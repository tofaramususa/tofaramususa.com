import type { MetadataRoute } from "next";

import { getAllPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts().filter((p) => !p.draft);

  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/posts`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/projects`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/hire`, changeFrequency: "monthly", priority: 0.7 },
    ...posts.map((p) => ({
      url: `${site.url}/posts/${p.slug}`,
      lastModified: p.updated ?? p.date,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
