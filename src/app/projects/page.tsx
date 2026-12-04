import type { Metadata } from "next";

import { rssAlternate } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects | Tofara Mususa",
  description: "Open-source work, products and side projects by Tofara Mususa.",
  alternates: { canonical: "/projects", ...rssAlternate },
};

// Add a project: append to this list. `url` is optional.
const projects: { name: string; url?: string; status?: string; description: string }[] = [
  {
    name: "pgwarden",
    status: "in progress",
    description: "A Postgres query gateway written in TypeScript. Design write-up coming soon on the blog.",
  },
  {
    name: "12-factor-agents (contributor)",
    url: "https://github.com/humanlayer/12-factor-agents",
    description: "Principles for building reliable LLM-powered software that holds up in production.",
  },
  {
    name: "Sylabl",
    url: "https://www.sylabl.co/cambridge/search",
    description:
      "Hybrid search for Cambridge IGCSE and A Level past papers using LLM embeddings and pgvector. 16,000+ papers indexed, 82 students on day one.",
  },
  {
    name: "TLabs",
    url: "https://www.tlabs.build/",
    description: "AI-first software studio building intelligent automation and scalable systems for companies.",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <h1 className="text-center mx-auto w-full bg-ash py-2 bold-header header-title">
        <strong>PROJECTS</strong>
      </h1>
      <p>Things I build outside my day job, in the open where I can.</p>

      {projects.map((p) => (
        <div key={p.name}>
          <h3>
            {p.url ? (
              <a href={p.url} target="_blank" rel="noopener noreferrer">
                {p.name}
              </a>
            ) : (
              p.name
            )}
            {p.status && <span className="ml-2 text-sm text-smoke font-['Departure_Mono']">{p.status}</span>}
          </h3>
          <p>{p.description}</p>
        </div>
      ))}
    </>
  );
}
