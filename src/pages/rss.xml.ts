import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
  const entries = [
    ...(await getCollection("posts")),
    ...(await getCollection("notes")),
  ].sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  return rss({
    title: "Scott Tsuchiyama",
    description: "Thoughts and experiments with AI, from a software engineer in Seattle.",
    site: context.site!,
    items: entries.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.date,
      link: `${import.meta.env.BASE_URL}${entry.collection}/${entry.id}/`,
      categories: [entry.collection === "notes" ? "Note" : "Post"],
      content: entry.rendered?.html,
    })),
  });
}
