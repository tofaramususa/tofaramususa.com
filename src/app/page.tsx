import type { Metadata } from "next";
import Link from "next/link";

import { formatDate, getAllPosts } from "@/lib/posts";
import { rssAlternate, site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/", ...rssAlternate },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Software Engineer",
  sameAs: Object.values(site.socials).filter(Boolean),
};

export default function Home() {
  const latest = getAllPosts().slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <h1 className="text-center mx-auto w-full bg-ash py-2 bold-header header-title">
        <strong>A.I • FULL-STACK</strong>
      </h1>

      <p className="text-center !mt-6 text-lg font-semibold">
        <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="underline">
          LinkedIn
        </a>
        {" • "}
        <a
          href={site.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          GitHub
        </a>
      </p>

      {latest.length > 0 && (
        <>
          <h3>Latest Writing</h3>
          <ul>
            {latest.map((post) => (
              <li key={post.slug}>
                <Link href={`/posts/${post.slug}`}>{post.title}</Link>{" "}
                <span className="text-sm text-smoke font-['Departure_Mono']">{formatDate(post.date)}</span>
              </li>
            ))}
          </ul>
          <p>
            <Link href="/posts">All posts →</Link>
          </p>
        </>
      )}

      <h3>About Me</h3>

      <p>
        Hi, I&apos;m <strong>Tofara</strong>, a software engineer raised in <strong>Harare, Zimbabwe</strong>, now based between <strong>Dubai and Abu Dhabi</strong>. I really enjoy building software, and outside of work, I spend most of my time experimenting with AI and new technologies.
      </p>

      <p>
        My job and career have required me to get great at <strong>AI</strong>, <strong>full-stack development</strong>, and <strong>infrastructure engineering</strong>, building production-grade systems that scale, adapt, and solve real-world problems. I&apos;ve worked across the full stack, from designing APIs and scalable architectures to developing <strong>agentic AI workflows</strong> that automate complex reasoning tasks.
      </p>

      <p>
        I&apos;m all about the quality behind software, transforming ideas into reliable, intelligent systems. My work combines <strong>deep technical problem-solving</strong> with <strong>product mindset</strong>: performance, maintainability, and real-world impact.
      </p>

      <h3>What I Do</h3>

      <p>
        I&apos;ve been engineering at fast-moving, high-tech startups, and I currently work as a <strong>Software Engineer</strong> at <strong><a href="https://mercanis.com/" target="_blank" rel="noopener noreferrer">Mercanis</a></strong>, a German AI startup that raised <strong>$30M in Series A</strong> (2025).
      </p>

      <p>
        My full AI engineering stack:
      </p>

      <ul>
        <li>
          <strong>Architecting agentic AI systems and event-driven microservices</strong>: designing multi-agent workflows with LangGraph and custom agent frameworks for autonomous reasoning, tool orchestration, and state management across distributed systems. Building production backend services with Node.js, NestJS, TypeScript, and FastAPI on AWS infrastructure.
        </li>
        <li>
          <strong>Integrating LLM APIs and building AI-native applications</strong>: working with OpenAI, Anthropic (Claude), Hugging Face Transformers, and Perplexity to build production systems with multi-model orchestration, streaming responses, function calling, and Model Context Protocol (MCP) integrations.
        </li>
        <li>
          <strong>Building full-stack web applications</strong>: developing real-time AI dashboards and interactive agent interfaces using TypeScript, Next.js, React, and Tailwind CSS. Implementing REST APIs with PostgreSQL, MongoDB, and Redis for data persistence and caching.
        </li>
        <li>
          <strong>Implementing infrastructure and observability at scale</strong>: deploying containerized services with Docker and Kubernetes, building CI/CD pipelines via GitHub Actions, and monitoring production LLM systems with event streaming and asynchronous processing.
        </li>
      </ul>

      <p>
        At my core, I&apos;m a <strong><a href="https://teachyourselfcs.com/" target="_blank" rel="noopener noreferrer">Type 1 engineer</a></strong> with deep engineering fundamentals, able to learn what&apos;s needed to get the job done well. I care about every layer, from the database schema to the user experience, and the intelligence that connects them.
      </p>

      <h3>Ventures & Side Projects</h3>

      <p>
        Outside work, I&apos;m building:
      </p>

      <ul>
        <li>
          <strong><a href="https://www.sylabl.co/cambridge/search" target="_blank" rel="noopener noreferrer">Sylabl</a></strong>: hybrid search platform for Cambridge past papers using LLM embeddings + pgvector. 16,000+ papers indexed, 82 students on day one. Built to solve the broken-link mess I dealt with during my Cambridge exams.
        </li>
        <li>
          <strong><a href="https://www.tlabs.build/" target="_blank" rel="noopener noreferrer">TLabs</a></strong>: AI-first software studio transforming how companies operate through intelligent automation and scalable system design.
        </li>
      </ul>

      <h3>Technical Expertise</h3>

      <p>
        I&apos;m fluent in multiple layers of modern engineering:
      </p>

      <ul>
        <li>
          <strong>Languages:</strong> Python, TypeScript, C, C++, Go
        </li>
        <li>
          <strong>AI Dev Tools:</strong> Claude Code, Cursor, GitHub Copilot, Model Context Protocol (MCP), and prompt engineering
        </li>
        <li>
          <strong>LLM APIs & SDKs:</strong> OpenAI, Anthropic (Claude), Hugging Face Transformers, Perplexity, Groq, and Cohere
        </li>
        <li>
          <strong>Frameworks & Testing:</strong> FastAPI, Next.js, NestJS, React, LangGraph, CrewAI, pytest, Jest
        </li>
        <li>
          <strong>Infrastructure & Cloud:</strong> Docker, Kubernetes, AWS, Cloudflare Workers, Redis, RabbitMQ, PostgreSQL, MongoDB, GitHub Actions, Prometheus, Grafana
        </li>
        <li>
          <strong>AI Systems:</strong> RAG pipelines, vector databases (Pinecone, Qdrant), agentic workflows, LLM evaluation tools, and prompt engineering
        </li>
        <li>
          <strong>Automation:</strong> n8n, Pipedream
        </li>
        <li>
          <strong>Software Principles:</strong> SOLID, Domain-Driven Design (DDD), Test-Driven Development (TDD), and Clean Architecture
        </li>
      </ul>

      <p>
        My foundation was built on <strong>two years of intensive C/C++ programming</strong>, where I developed HTTP servers, game engines, and multithreaded applications. This low-level grounding taught me how computers truly work (memory, processes, networking) and gave me the technical confidence to design complex, distributed systems.
      </p>

      <p>
        I later transitioned to full-stack web and AI development, where I now blend modern web frameworks with machine intelligence, creating systems that <em>learn</em>, <em>adapt</em>, and <em>scale</em>.
      </p>

      <h3>Work & Collaboration</h3>

      <p>
        Beyond the technical layer, I bring <strong>strong communication and teamwork</strong>. I&apos;ve worked in remote, multicultural teams spanning the US, Europe, UAE, and Africa, coordinating across time zones, aligning business priorities with technical execution, and delivering consistently.
      </p>

      <p>
        I&apos;m comfortable working directly with <strong>non-technical founders, PMs, and clients</strong>, translating high-level product ideas into concrete technical solutions. I also enjoy mentoring peers, reviewing code, and improving developer workflows through automation and DevOps practices.
      </p>

      <p>
        My professional values are: <strong>clarity, reliability, and precision</strong>, whether in communication or code.
      </p>

      <h3>Education</h3>

      <ul>
        <li>
          <strong>École 42 Abu Dhabi</strong> (Software Engineering Program)
          <br />
          Intensive peer-driven program focused on low-level programming, system design, and large-scale software projects.
        </li>
        <li>
          <strong>Cambridge International A Levels:</strong> 1A*, 2A&apos;s, 1B (Mathematics and Physical Sciences)
        </li>
        <li>
          <strong>IGCSE:</strong> 8A*&apos;s and 1A
        </li>
        <li>
          <strong>SAT Math:</strong> 770 / 800
        </li>
      </ul>

      <p>
        These experiences trained me to think algorithmically, debug deeply, and approach problems with both creativity and rigor.
      </p>

      <h3>Vision & Craft</h3>

      <p>
        I believe the best software blends <strong>engineering precision</strong> with <strong>creative design</strong>. My long-term goal is to create systems that serve millions of users, combining robust infrastructure with human-centered AI capabilities.
      </p>

      <p>
        I&apos;m especially interested in how <strong>LLMs, agentic systems, and retrieval architectures</strong> can power the next generation of educational and productivity tools, systems that understand and adapt to human intent, not just execute commands.
      </p>

      <h3>Let&apos;s Talk</h3>

      <p>
        If you&apos;re building something ambitious, whether it&apos;s a startup, AI product, or open-source tool, I&apos;d love to hear about it.
      </p>

      <p>
        You can reach me via{" "}
        <a href="mailto:tofaramususa07@gmail.com">
          email
        </a>{" "}
        or connect with me on{" "}
        <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        .
      </p>

      <p>
        Let&apos;s build something <strong>intelligent</strong>, <strong>useful</strong>, and <strong>lasting</strong>.
      </p>
    </>
  );
}
