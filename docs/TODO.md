# To do: getting the blog live

Things only you can do. Tick them off as you go. The full per-post routine is in [publishing.md](publishing.md).

## 1. Before the first deploy

- [ ] Review the staged changes on `feat/blog`, then commit, push and merge to `main`.
- [ ] **Vercel → Settings → Domains:** add `tofaramususa.com` as the primary domain and set `tofaramususa.me` to redirect (308) to it.
- [ ] **If your DNS goes through Cloudflare:** check the AI-crawler setting under Security → Bots. If it blocks AI crawlers, AI search tools can't find or cite your posts.
- [ ] **Check `/projects`:** correct the one-line descriptions of pgwarden and your 12-factor-agents contribution, and add a pgwarden link once the repo is public (`src/app/projects/page.tsx`).
- [ ] **Check `/hire`:** make sure it matches what you actually offer and doesn't conflict with your Mercanis contract (`src/app/hire/page.tsx`).
- [ ] **Font licence:** New York is Apple's font, licensed for Apple platforms. Decide whether to keep it on the web or swap to a free serif later.

## 2. Accounts (fill in `lib/site.ts` as you go)

- [ ] **Buttondown:** create a free account and set `buttondownUsername`. The signup form then shows under every post and on `/posts`.
- [ ] **DEV (dev.to):** create an account and set `socials.devto`. Then go to Settings → Extensions → "Publishing to DEV from RSS", use the feed `https://tofaramususa.com/rss.xml`, and tick **"Mark the RSS source as canonical URL by default"**.
- [ ] **X:** set `socials.x` to your profile URL.
- [ ] **daily.dev:** create an account and join 1–3 Squads (Node.js, GenAI/LLM, databases).
- [ ] **Hacker News:** create an account. Comment for a while before you submit anything of your own.
- [ ] **Lobsters:** ask for an invite through the Postgres or open-source community. You can't post self-promotion in your first 70 days.
- [ ] **GitHub profile README:** add one line linking to `tofaramususa.com/posts`.

## 3. After the first deploy

- [ ] Open `https://tofaramususa.com/rss.xml`, `/sitemap.xml`, `/robots.txt` and `/llms.txt` and check that they load.
- [ ] **Google Search Console:** verify the domain and submit `https://tofaramususa.com/sitemap.xml`.
- [ ] **Bing Webmaster Tools:** import the site from Search Console (Bing also feeds ChatGPT search).
- [ ] Paste a post URL into a link-preview checker (for example opengraph.xyz) to see the share image.
- [ ] Check the site on your phone.

## 4. First posts

- [ ] Delete `content/posts/hello-world.md` (a test draft; it never shows in production) once your first real post exists.
- [ ] Write the first six posts, credibility first:
  1. [ ] Why I'm building pgwarden: a Postgres query gateway in TypeScript (design and threat model)
  2. [ ] Event sourcing with NestJS and Postgres: what broke in production
  3. [ ] Running LangGraph multi-agent systems in production: failure modes and fixes
  4. [ ] How I evaluate frontier LLMs on real coding tasks (methods only, no client data)
  5. [ ] What I learned contributing to 12-factor-agents
  6. [ ] A pgwarden deep-dive or benchmark, timed with a Show HN launch
- [ ] Pick a pace you can keep (for example one post every two weeks).

## 5. Later (after the move to Dubai and a UAE bank account)

- [ ] Decide whether to turn on Buttondown paid subscriptions or GitHub Sponsors for pgwarden.
- [ ] Optionally import your best posts to Medium (its import tool keeps the canonical link) for Partner Program reads.
- [ ] If the newsletter grows past a few thousand subscribers and you want a paid publication, look at Ghost(Pro).
