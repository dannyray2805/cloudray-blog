import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

export async function GET(context) {
  const posts = (await getCollection("blog", ({ data }) => !data.draft && !data.legacy))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  const base = `${import.meta.env.BASE_URL.replace(/\/+$/, "")}/`;
  const site = new URL(base, context.site);

  return rss({
    title: "Cloudray",
    description: "Notes on cloud infrastructure, virtualisation and the systems in between.",
    site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `articles/${post.id}/`
    }))
  });
}
