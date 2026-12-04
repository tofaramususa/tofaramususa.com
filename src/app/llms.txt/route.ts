import { getAllPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// https://llmstxt.org: a plain summary of the site for AI tools.
export function GET() {
  const posts = getAllPosts().filter((p) => !p.draft);

  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Pages",
    "",
    `- [About](${site.url}/): background, experience and skills`,
    `- [Projects](${site.url}/projects): open-source work and side projects`,
    `- [Hire](${site.url}/hire): contract and AI-evaluation work`,
    "",
    "## Posts",
    "",
    ...posts.map((p) => `- [${p.title}](${site.url}/posts/${p.slug}): ${p.description}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
