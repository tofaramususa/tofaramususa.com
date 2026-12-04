import type { Metadata } from "next";
import Link from "next/link";

import { rssAlternate, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work with me | Tofara Mususa",
  description:
    "Contract work on backend systems, AI agents and LLM evaluation by Tofara Mususa.",
  alternates: { canonical: "/hire", ...rssAlternate },
};

export default function HirePage() {
  return (
    <>
      <h1 className="text-center mx-auto w-full bg-ash py-2 bold-header header-title">
        <strong>WORK WITH ME</strong>
      </h1>
      <p>
        I take on a small amount of contract work alongside my full-time role. I&apos;m most useful
        where backend engineering and AI meet.
      </p>

      <h3>What I can help with</h3>
      <ul>
        <li>
          <strong>Agentic AI systems</strong>: multi-agent workflows with LangGraph or custom
          frameworks, tool orchestration, MCP integrations, taken from prototype to production.
        </li>
        <li>
          <strong>LLM evaluation</strong>: designing evals for real coding and reasoning tasks, and
          measuring whether a model or prompt change actually helps.
        </li>
        <li>
          <strong>Backend and data</strong>: Node.js/NestJS and Python services, Postgres schema and
          query work, event-driven architecture on AWS.
        </li>
      </ul>

      <h3>How I work</h3>
      <p>
        Remote, async-friendly, used to teams across Europe, the US, the UAE and Africa. Clear
        written updates, tested code, and honest estimates.
      </p>

      <h3>Get in touch</h3>
      <p>
        Email me at <a href={`mailto:${site.email}`}>{site.email}</a> with a few lines on what
        you&apos;re building. You can also read <Link href="/posts">my writing</Link> or see{" "}
        <Link href="/projects">my projects</Link> first.
      </p>
    </>
  );
}
