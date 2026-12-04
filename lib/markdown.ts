import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";

// One pipeline for both the post page and the RSS feed.
export async function markdownToHtml(markdown: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, { behavior: "wrap" })
    .use(rehypePrettyCode, { theme: "github-light", keepBackground: true })
    .use(rehypeStringify)
    .process(markdown);
  return String(file);
}

// RSS readers and DEV's importer need absolute URLs for images and links.
// Only touches attributes inside real tags: text in code blocks has `<` escaped,
// so an `href="/..."` written in a code example is left alone.
export function absolutizeUrls(html: string, baseUrl: string): string {
  return html.replace(/<[^>]+>/g, (tag) =>
    tag.replace(/\s(src|href)="\/(?!\/)/g, ` $1="${baseUrl}/`)
  );
}
