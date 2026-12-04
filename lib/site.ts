// Single source of truth for site-wide details.
// Leave a social handle empty ("") to hide its link.
export const site = {
  url: "https://tofaramususa.com",
  name: "Tofara Mususa",
  title: "Tofara Mususa | Software Engineer",
  description:
    "Software engineer from Harare, Zimbabwe, based in the UAE. Writing about backend systems, Postgres and AI agents.",
  email: "tofaramususa07@gmail.com",
  socials: {
    github: "https://github.com/tofaramususa",
    x: "", // e.g. "https://x.com/yourhandle"
    linkedin: "https://www.linkedin.com/in/tofara-mususa",
    devto: "", // e.g. "https://dev.to/yourhandle"
  },
  buttondownUsername: "", // your Buttondown username, enables the newsletter form
};

// Next.js replaces (not merges) `openGraph` too, so pages spread this in.
export const ogBase = { siteName: site.name, locale: "en_GB" };

// Next.js replaces (not merges) `alternates` when a page sets its own, so every
// page that sets a canonical URL must also spread this in to keep the RSS link.
export const rssAlternate = { types: { "application/rss+xml": `${site.url}/rss.xml` } };
