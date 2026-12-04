# Publishing playbook

Your site is the original home of every post. Everything else is a copy or a link pointing back to it.

## Write a post

1. `pnpm new-post "Your title"` creates `content/posts/your-title.md` as a draft.
2. Fill in `description` (1–2 sentences, used for search, RSS and share cards) and `tags`.
3. `pnpm dev`, then open `http://localhost:3000/posts/your-title`. Drafts show only in dev.
4. Images go in `public/posts/your-title/` and are linked as `/posts/your-title/image.png`.
5. When it's ready, set `draft: false`, push to `main`, and Vercel deploys it.

Frontmatter reference:

```yaml
title: "..."
description: "..."
date: 2026-12-10
updated: 2026-12-20   # optional, when you revise it
tags: [postgres, typescript]
draft: false
devto: https://dev.to/...            # optional, adds a "Discuss on DEV" link
hn: https://news.ycombinator.com/... # optional, adds a "Discuss on Hacker News" link
```

Publishing automatically updates `/rss.xml`, `/sitemap.xml`, `/llms.txt`, the home page's "Latest Writing", and the post's share image.

## After it's live (per post)

1. **Wait about a day** so search engines index your copy first.
2. **DEV**: the RSS import creates a draft with the canonical URL already set. Review it, add up to 4 tags, publish.
3. **daily.dev**: share to 1–3 relevant Squads.
4. **X**: a short thread (key idea, a code screenshot) linking to your site, not to DEV.
5. **Best posts only**:
   - Hacker News as a normal link. Use Show HN only for something people can run (a tool or library you built).
   - Lobsters once invited. Keep self-promotion under a quarter of your activity; no self-promo in your first 70 days.
   - One relevant subreddit. Read its rules first.
6. **Newsletter**: send the post to your Buttondown list (paste the intro and link).
7. Add the DEV and HN URLs to the frontmatter so readers can find the discussion.

## Where to share by topic

| Topic | Where |
| --- | --- |
| Postgres | HN, Lobsters (`databases`), r/PostgreSQL, daily.dev database Squads |
| NestJS / TypeScript / event sourcing | DEV (#node #typescript #architecture), daily.dev Node.js Squad, r/node |
| LangGraph / agents / AI evals | X, DEV #ai, daily.dev GenAI Squads, r/LangChain, HN for rigorous eval write-ups |

## One-time setup

- [ ] Vercel: make `tofaramususa.com` the primary domain and redirect `tofaramususa.me` to it.
- [ ] If DNS runs through Cloudflare, check its AI-crawler setting isn't blocking search bots.
- [ ] Google Search Console and Bing Webmaster Tools: verify the domain, submit `https://tofaramususa.com/sitemap.xml`.
- [ ] Buttondown: create an account, put the username in `lib/site.ts` (`buttondownUsername`). The signup form appears automatically.
- [ ] DEV: create an account; Settings → Extensions → "Publishing to DEV from RSS", feed `https://tofaramususa.com/rss.xml`, tick "Mark the RSS source as canonical URL by default". Add the profile URL to `lib/site.ts`.
- [ ] X: add your profile URL to `lib/site.ts`.
- [ ] daily.dev and Hacker News accounts.
- [ ] GitHub profile README linking to the site.

## Keep in mind

- Never cross-post without the canonical link back to your site.
- Write about patterns and methods, not client or employer specifics (Mercanis contract, NDAs).
