import { Feed } from "feed";

import { absolutizeUrls, markdownToHtml } from "@/lib/markdown";
import { getAllPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// Full-content feed. DEV's RSS import uses it (with "mark as canonical" on).
export async function GET() {
  const posts = getAllPosts().filter((p) => !p.draft);

  const feed = new Feed({
    id: site.url,
    link: `${site.url}/posts`,
    title: `${site.name}: Posts`,
    description: site.description,
    language: "en",
    copyright: `© ${new Date().getFullYear()} ${site.name}`,
    // Newest change across all posts, so edits to older posts count too.
    updated: posts.length
      ? new Date(posts.map((p) => p.updated ?? p.date).sort().at(-1)!)
      : new Date(),
    feedLinks: { rss: `${site.url}/rss.xml` },
    author: { name: site.name, link: site.url },
  });

  for (const post of posts) {
    const url = `${site.url}/posts/${post.slug}`;
    feed.addItem({
      id: url,
      link: url,
      title: post.title,
      description: post.description,
      content: absolutizeUrls(await markdownToHtml(post.content), site.url),
      // Original publish date: an edit must not make a post look new in readers or DEV.
      date: new Date(post.date),
      category: post.tags.map((name) => ({ name })),
      author: [{ name: site.name, link: site.url }],
    });
  }

  return new Response(feed.rss2(), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
