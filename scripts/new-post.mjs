// Usage: pnpm new-post "My post title"
import fs from "node:fs";
import path from "node:path";

const title = process.argv.slice(2).join(" ").trim();
if (!title) {
  console.error('Usage: pnpm new-post "My post title"');
  process.exit(1);
}

const slug = title
  .normalize("NFKD")
  .replace(/[\u0300-\u036f]/g, "") // "Café" -> "Cafe"
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "");

if (!slug) {
  console.error("Could not make a URL slug from that title. Use some Latin letters or numbers.");
  process.exit(1);
}
const file = path.join("content/posts", `${slug}.md`);

if (fs.existsSync(file)) {
  console.error(`${file} already exists`);
  process.exit(1);
}

// Local date, so a post started early morning in the UAE gets today's date.
const now = new Date();
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
fs.writeFileSync(
  file,
  `---
title: ${JSON.stringify(title)}
description: ""
date: ${today}
tags: []
draft: true
---

Write here.
`
);
console.log(`Created ${file}. Preview with: pnpm dev, then open /posts/${slug}`);
