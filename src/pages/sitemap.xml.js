import { getCollection } from "astro:content";

const escapeXml = (value) => value.replace(/[<>&'"]/g, (character) => ({
  "<": "&lt;",
  ">": "&gt;",
  "&": "&amp;",
  "'": "&apos;",
  '"': "&quot;"
})[character]);

export async function GET(context) {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  const base = `${import.meta.env.BASE_URL.replace(/\/+$/, "")}/`;
  const site = new URL(base, context.site);
  const urls = [
    site.href,
    new URL("virtualization-blogs/", site).href,
    ...posts.map((post) => new URL(`articles/${encodeURIComponent(post.id)}/`, site).href)
  ];
  const entries = urls.map((url) => `<url><loc>${escapeXml(url)}</loc></url>`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" }
  });
}
