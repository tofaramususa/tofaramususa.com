import { notFound } from "next/navigation";

import { getAllPosts, getPost } from "@/lib/posts";
import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Post by Tofara Mususa";
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return ogImage(post.title, `${post.readingTime} · tofaramususa.com`);
}
