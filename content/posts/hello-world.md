---
title: "Hello world: how this blog works"
description: "A test post that exercises code highlighting, tables and images. Stays a draft, so it only shows in pnpm dev."
date: 2026-12-02
tags: [meta, nextjs]
draft: true
---

This post exists to check the publishing pipeline. It is a draft, so it only appears when running `pnpm dev`.

## Code

```ts
import { getAllPosts } from "@/lib/posts";

export function latest(n = 3) {
  return getAllPosts().slice(0, n);
}
```

```sql
SELECT id, title FROM posts WHERE draft = false ORDER BY date DESC;
```

## A table

| Platform | Role            | Cost |
| -------- | --------------- | ---- |
| This site | Canonical home | Free |
| DEV      | Cross-post      | Free |

## An image

Put images in `public/posts/<slug>/` and link them like this:

![Site logo](/logo.svg)

> Blockquotes work too.
