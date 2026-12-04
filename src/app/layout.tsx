import "./globals.css";
import { ReactNode } from "react";

import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { Layout, Main } from "@/components/craft";
import Navbar from "./components/Navbar";

import { cn } from "@/lib/utils";
import { ogBase, rssAlternate, site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  // No canonical here: it would mark the 404 page as the home page. Pages set their own.
  alternates: { ...rssAlternate },
  openGraph: { ...ogBase, type: "website" },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      {
        url: "/gear-svgrepo-com.svg"
      },
    ],
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <Layout>
      <body className={cn("m-6 text-lg antialiased text-color-black")}>
        <Navbar />
        <Main className="fade-in-2 mx-auto mt-0 max-w-xl">{children}</Main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </Layout>
  );
}

const Footer = () => {
  const links = [
    { label: "GitHub", href: site.socials.github },
    { label: "X", href: site.socials.x },
    { label: "LinkedIn", href: site.socials.linkedin },
    { label: "DEV", href: site.socials.devto },
    { label: "RSS", href: "/rss.xml" },
    { label: "Email", href: `mailto:${site.email}` },
  ].filter((l) => l.href);

  return (
    <footer className="text-sm fade-in-3 mx-auto mb-12 max-w-xl px-0 text-muted-foreground">
      <div className="w-full">
        <nav className="flex flex-wrap gap-x-4 gap-y-1 font-['Departure_Mono']">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
              className="transition-all hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <p className="mt-2">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
