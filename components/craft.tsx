import * as React from "react";

import { cn } from "@/lib/utils";

type LayoutProps = {
  children: React.ReactNode;
  className?: string;
};

const Layout = ({ children, className }: LayoutProps) => {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "no-scrollbar scroll-smooth antialiased focus:scroll-auto",
        className
      )}
    >
      {children}
    </html>
  );
};

type MainProps = {
  children: React.ReactNode;
  className?: string;
};

const Main = ({ children, className }: MainProps) => {
  return (
    <main
      className={cn(
        // General Prose
        "prose:font-sans prose prose-neutral max-w-none text-black lg:prose-lg",
        // Prose Headings
        "prose-headings:mt-8 prose-headings:text-lg prose-headings:font-semibold prose-headings:text-primary prose-h1:mt-0 prose-h1:prose-2xl prose-h2:mt-0 sm:prose-headings:mt-12 sm:prose-h1:mt-0 sm:prose-h2:mt-0 prose-h2:w-fit prose-h2:mb-0",
        // Prose Paragraphs
        "prose-p:mb-0",
        // Prose Strong
        "prose-strong:font-semibold",
        // Inline Links
		"prose-a:text-muted-foreground prose-a:no-underline prose-a:transition-all hover:prose-a:text-primary prose-a:[--tw-border-opacity:1] prose-a:[border-color:rgb(59,130,246,var(--tw-border-opacity))]",
        // Blockquotes
        "prose-blockquote:not-italic",
        "pb-12 sm:pb-24",
        className
      )}
    >
      {children}
    </main>
  );
};
export { Layout, Main };
