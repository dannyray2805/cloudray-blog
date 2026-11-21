import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const api = "https://public-api.wordpress.com/rest/v1.1/sites/40239892";
const siteBase = "/cloudray-blog/";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentDirectory = path.join(root, "src", "content", "blog");
const publicDirectory = path.join(root, "public");
const uploadHosts = new Set(["cloudray.wordpress.com", "cloudray.files.wordpress.com"]);

function decodeHtml(value) {
  const named = {
    amp: "&", apos: "'", copy: "©", gt: ">", hellip: "…", ldquo: "“",
    lsquo: "‘", lt: "<", mdash: "—", nbsp: " ", ndash: "–", quot: '"',
    rdquo: "”", reg: "®", rsquo: "’", trade: "™"
  };
  return value
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)))
    .replace(/&([a-z]+);/gi, (entity, name) => named[name.toLowerCase()] ?? entity);
}

function cleanText(value) {
  return decodeHtml(value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ")).trim();
}

function jsonString(value) {
  return JSON.stringify(value);
}

function getTerms(value) {
  if (!value) return [];
  const terms = Array.isArray(value) ? value : Object.values(value);
  return terms.map((term) => decodeHtml(term.name ?? String(term))).filter(Boolean);
}

function mediaRelativePath(value) {
  let url;
  try {
    url = new URL(decodeHtml(value));
  } catch {
    return undefined;
  }
  if (!uploadHosts.has(url.hostname.toLowerCase()) || !url.pathname.startsWith("/wp-content/uploads/")) {
    return undefined;
  }

  const segments = url.pathname.slice("/wp-content/uploads/".length).split("/").map((part) => {
    const decoded = decodeURIComponent(part);
    if (!decoded || decoded === "." || decoded === "..") {
      throw new Error(`Unsafe media path in ${value}`);
    }
    return decoded.replace(/[<>:"|?*\\]/g, "_").replace(/[. ]+$/g, "_");
  });
  return path.posix.join("assets", "wordpress", ...segments);
}

function publicMediaUrl(relativePath) {
  const encoded = relativePath.split("/").map(encodeURIComponent).join("/");
  return `${siteBase}${encoded}`;
}

function urlKey(value) {
  const url = new URL(value);
  const pathname = url.pathname.replace(/\/+$/, "") || "/";
  return `${url.hostname.toLowerCase()}${pathname}`;
}

function attribute(tag, name) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = tag.match(new RegExp(`\\b${escapedName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"));
  return match?.[1] ?? match?.[2] ?? match?.[3];
}

function findUrls(html) {
  return [...html.matchAll(/https?:\/\/[^\s"'<>]+/g)]
    .map((match) => match[0].replace(/[),.;\]]+$/g, ""));
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`WordPress API returned ${response.status} for ${url}`);
  return response.json();
}

async function downloadMedia(url, relativePath) {
  const destination = path.join(publicDirectory, ...relativePath.split("/"));
  await mkdir(path.dirname(destination), { recursive: true });

  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(url, { headers: { "user-agent": "Cloudray-archive-import/1.0" } });
      if (response.status === 429 || response.status >= 500) {
        lastError = new Error(`Media server returned ${response.status} for ${url}`);
        await new Promise((resolve) => setTimeout(resolve, attempt * 1000));
        continue;
      }
      if (!response.ok) throw new Error(`Media download returned ${response.status} for ${url}`);

      const contentType = response.headers.get("content-type") ?? "";
      if (!contentType.startsWith("image/") && contentType !== "application/pdf") {
        throw new Error(`Unexpected media type ${contentType || "(missing)"} for ${url}`);
      }

      const bytes = Buffer.from(await response.arrayBuffer());
      if (bytes.length === 0) throw new Error(`Downloaded empty media file from ${url}`);
      await writeFile(destination, bytes);
      return bytes.length;
    } catch (error) {
      lastError = error;
      if (attempt === 3 || !(error instanceof TypeError)) throw error;
      await new Promise((resolve) => setTimeout(resolve, attempt * 1000));
    }
  }
  throw lastError;
}

const [postsResult, pagesResult] = await Promise.all([
  fetchJson(`${api}/posts/?type=post&number=100`),
  fetchJson(`${api}/posts/?type=page&number=100`)
]);
const posts = postsResult.posts.filter((post) => post.status === "publish");
const pages = pagesResult.posts.filter((page) => page.status === "publish");
if (posts.length !== postsResult.found) {
  throw new Error(`Expected ${postsResult.found} published posts, received ${posts.length}`);
}

const postById = new Map(posts.map((post) => [String(post.ID), post]));
const routeById = new Map(posts.map((post) => [String(post.ID), `${siteBase}articles/${encodeURIComponent(post.slug)}/`]));
const routesByPath = new Map();
for (const post of posts) {
  const route = routeById.get(String(post.ID));
  const otherUrls = Array.isArray(post.other_URLs)
    ? post.other_URLs
    : Object.values(post.other_URLs ?? {});
  for (const permalink of [post.URL, post.guid, post.short_URL, ...otherUrls]) {
    if (permalink) routesByPath.set(urlKey(permalink), route);
  }
}

const pageRoutes = new Map();
for (const page of pages) {
  if (page.slug === "about-us") pageRoutes.set(urlKey(page.URL), `${siteBase}#about`);
  if (page.slug === "virtualization-blogs") pageRoutes.set(urlKey(page.URL), `${siteBase}virtualization-blogs/`);
}

const mediaByPath = new Map();
for (const post of posts) {
  for (const url of findUrls(post.content)) {
    const relativePath = mediaRelativePath(url);
    if (!relativePath) continue;
    const existing = mediaByPath.get(relativePath);
    if (!existing || new URL(url).hostname === "cloudray.wordpress.com") {
      mediaByPath.set(relativePath, url);
    }
  }
}

const mediaPaths = new Map([...mediaByPath.keys()].map((relativePath) => [relativePath, publicMediaUrl(relativePath)]));
const mediaCount = mediaByPath.size;
const mediaEntries = [...mediaByPath.entries()];
let mediaBytes = 0;
for (let offset = 0; offset < mediaEntries.length; offset += 8) {
  const batch = mediaEntries.slice(offset, offset + 8);
  const batchBytes = await Promise.all(batch.map(([relativePath, url]) => downloadMedia(url, relativePath)));
  mediaBytes += batchBytes.reduce((sum, size) => sum + size, 0);
  console.log(`Downloaded ${Math.min(offset + batch.length, mediaCount)} / ${mediaCount} media files`);
}

const attachmentRoutes = new Map();
for (const post of posts) {
  for (const tag of post.content.matchAll(/<img\b[^>]*>/gi)) {
    const permalink = attribute(tag[0], "data-permalink");
    const original = attribute(tag[0], "data-orig-file") ?? attribute(tag[0], "src");
    const relativePath = original && mediaRelativePath(original);
    if (permalink && relativePath) {
      attachmentRoutes.set(urlKey(decodeHtml(permalink)), mediaPaths.get(relativePath));
    }
  }
}

const unresolved = new Set();
function rewriteUrl(raw) {
  let value = decodeHtml(raw);
  const trailing = value.match(/[),.;\]]+$/)?.[0] ?? "";
  if (trailing) value = value.slice(0, -trailing.length);

  let url;
  try {
    url = new URL(value);
  } catch {
    return raw;
  }

  const host = url.hostname.toLowerCase();
  const relativeMediaPath = mediaRelativePath(value);
  if (relativeMediaPath) {
    const localUrl = mediaPaths.get(relativeMediaPath);
    if (!localUrl) throw new Error(`Media URL was not downloaded: ${value}`);
    return `${localUrl}${trailing}`;
  }

  if (host === "cloudray.wordpress.com" || host === "wp.me") {
    let destination;
    if (host === "cloudray.wordpress.com") {
      const postId = url.searchParams.get("p");
      destination = (postId && routeById.get(postId))
        ?? attachmentRoutes.get(urlKey(value))
        ?? routesByPath.get(urlKey(value))
        ?? pageRoutes.get(urlKey(value));

      if (!destination && url.pathname === "/") destination = `${siteBase}#about`;
      if (!destination && /^\/(?:category|tag|20\d{2})(?:\/|$)/i.test(url.pathname)) {
        destination = `${siteBase}#articles`;
      }
      if (!destination && url.pathname.includes("/feed")) destination = `${siteBase}rss.xml`;

      if (!destination) {
        const parentPost = posts
          .filter((post) => url.pathname.startsWith(new URL(post.URL).pathname))
          .sort((a, b) => b.URL.length - a.URL.length)[0];
        if (parentPost) destination = routeById.get(String(parentPost.ID));
      }
    } else {
      destination = routesByPath.get(urlKey(value));
    }

    if (destination) return `${destination}${url.hash}${trailing}`;
    unresolved.add(value);
    return `${siteBase}#articles${trailing}`;
  }

  return raw;
}

const seenSlugs = new Set();
for (const post of posts) {
  const slug = post.slug;
  if (!/^[a-z0-9-]+$/i.test(slug) || seenSlugs.has(slug)) {
    throw new Error(`Invalid or duplicate WordPress post slug: ${slug}`);
  }
  seenSlugs.add(slug);

  const title = cleanText(post.title);
  const categories = getTerms(post.terms?.category ?? post.categories);
  const tags = getTerms(post.terms?.post_tag ?? post.tags);
  const category = categories[0] ?? "Uncategorized";
  const allTags = [...new Set([...tags, ...categories.slice(1)])];
  const description = cleanText(post.excerpt).slice(0, 280);
  const publishedDate = new Date(post.date);
  if (Number.isNaN(publishedDate.valueOf())) throw new Error(`Invalid publication date for post ${post.ID}`);
  const date = post.date.slice(0, 10);
  const body = post.content.trim().replace(/https?:\/\/[^\s"'<>]+/g, rewriteUrl);

  const frontmatter = [
    "---",
    `title: ${jsonString(title)}`,
    `pubDate: ${date}`,
    `description: ${jsonString(description)}`,
    `category: ${jsonString(category)}`,
    `tags: ${JSON.stringify(allTags)}`,
    "draft: false",
    "---",
    "",
    body,
    ""
  ].join("\n");
  await writeFile(path.join(contentDirectory, `${slug}.md`), frontmatter, "utf8");
}

console.log(`Imported ${posts.length} published articles and indexed ${pages.length} published pages.`);
console.log(`Stored ${mediaCount} local media files (${(mediaBytes / 1024 / 1024).toFixed(1)} MiB).`);
if (unresolved.size) {
  console.warn(`Mapped ${unresolved.size} unmatched old internal links to the native article archive:`);
  for (const value of [...unresolved].slice(0, 30)) console.warn(`  ${value}`);
}
