import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { NewsletterForm } from "@/components/NewsletterForm";
import { markdownToHtml } from "@/lib/markdown";
import { formatDate, getAllPosts, getPost } from "@/lib/posts";
import { ogBase, rssAlternate, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `/posts/${post.slug}`;
  return {
    title: `${post.title} | Tofara Mususa`,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: url, ...rssAlternate },
    openGraph: {
      ...ogBase,
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [site.name],
      tags: post.tags,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const html = await markdownToHtml(post.content);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    url: `${site.url}/posts/${post.slug}`,
    image: `${site.url}/posts/${post.slug}/opengraph-image`,
    keywords: post.tags.join(", "),
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <header className="not-prose mb-8">
        <h1 className="post-title">{post.title}</h1>
        <div className="mt-3 text-sm text-smoke font-['Departure_Mono']">
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime}
          {post.updated && <> · updated {formatDate(post.updated)}</>}
          {post.draft && " · DRAFT"}
        </div>
        {post.tags.length > 0 && (
          <div className="mt-2 text-sm text-smoke font-['Departure_Mono']">
            {post.tags.map((t) => `#${t}`).join(" ")}
          </div>
        )}
      </header>

      {/* Our own Markdown from the repo, rendered at build time. */}
      <div className="post-body" dangerouslySetInnerHTML={{ __html: html }} />

      {(post.devto || post.hn) && (
        <p className="text-base">
          Discuss on{" "}
          {post.devto && <a href={post.devto}>DEV</a>}
          {post.devto && post.hn && " or "}
          {post.hn && <a href={post.hn}>Hacker News</a>}.
        </p>
      )}

      <NewsletterForm />

      <p className="mt-12 text-base">
        <Link href="/posts">← All posts</Link>
      </p>
    </article>
  );
}
