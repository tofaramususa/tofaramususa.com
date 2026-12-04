import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

const POSTS_DIR = path.join(process.cwd(), "content/posts");

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  updated?: string;
  tags: string[];
  draft: boolean;
  devto?: string;
  hn?: string;
  readingTime: string;
  content: string; // raw markdown
};

// Drafts are visible in `pnpm dev` only.
const showDrafts = process.env.NODE_ENV === "development";

function toDateString(value: unknown, field: string, file: string): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  throw new Error(`${file}: "${field}" must be a date like 2026-12-10`);
}

function readPost(file: string): Post {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = matter(raw);

  // A typo like `draft: "true"` or `draft: yes` must not publish the post.
  if (data.draft !== undefined && typeof data.draft !== "boolean") {
    throw new Error(`${file}: "draft" must be true or false, without quotes`);
  }
  // Half-written drafts may lack a description; a published post may not.
  const required = data.draft ? ["title", "date"] : ["title", "description", "date"];
  for (const field of required) {
    if (!data[field]) throw new Error(`${file}: missing "${field}" in frontmatter`);
  }

  return {
    slug: file.replace(/\.md$/, ""),
    title: String(data.title),
    description: String(data.description),
    date: toDateString(data.date, "date", file),
    updated: data.updated ? toDateString(data.updated, "updated", file) : undefined,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    draft: data.draft ?? false,
    devto: data.devto || undefined,
    hn: data.hn || undefined,
    readingTime: readingTime(content).text,
    content,
  };
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map(readPost)
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
