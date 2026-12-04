import type { Metadata } from "next";

import { rssAlternate } from "@/lib/site";
import Link from "next/link";

import { NewsletterForm } from "@/components/NewsletterForm";
import { formatDate, getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Posts | Tofara Mususa",
  description: "Writing on backend systems, Postgres and AI agents.",
  alternates: { canonical: "/posts", ...rssAlternate },
};

export default function PostsPage() {
  const posts = getAllPosts();

  return (
    <>
      <h1 className="text-center mx-auto w-full bg-ash py-2 bold-header header-title">
        <strong>POSTS</strong>
      </h1>
      <p>Notes from building backend systems, Postgres tooling and AI agents in production.</p>

      {posts.length === 0 ? (
        <p>First post coming soon.</p>
      ) : (
        <ul className="not-prose mt-8 space-y-8 list-none p-0">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/posts/${post.slug}`} className="group block">
                <div className="text-sm text-smoke font-['Departure_Mono']">
                  {formatDate(post.date)} · {post.readingTime}
                  {post.draft && " · DRAFT"}
                </div>
                <div className="text-xl font-semibold group-hover:text-blue transition-colors">
                  {post.title}
                </div>
                <p className="text-base text-dark mt-1">{post.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <NewsletterForm />
    </>
  );
}
