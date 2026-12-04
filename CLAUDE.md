# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio website for Tofara Mususa built with Next.js 15, TypeScript, and Tailwind CSS. The site showcases bio, work experience, and technical skills through a single-page layout with custom styling and typography.

## Tech Stack

- **Framework**: Next.js 15.5.9 (App Router)
- **Language**: TypeScript (strict mode enabled)
- **Styling**: Tailwind CSS with custom prose utilities and @tailwindcss/typography
- **UI Components**: shadcn/ui (default style)
- **Package Manager**: pnpm
- **Analytics**: Vercel Analytics
- **Fonts**: "Departure Mono" (headings/logo), "New York Large" (body text)

## Development Commands

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linter
pnpm lint
```

## Architecture

### Directory Structure

```
src/app/              # Next.js App Router pages
  ├── page.tsx        # Home page (main bio content)
  ├── layout.tsx      # Root layout with Navbar, Footer, Analytics
  ├── globals.css     # Global styles and Tailwind imports
  └── components/     # App-specific components (e.g., Navbar)

components/           # Shared components
  ├── craft.tsx       # Layout wrapper components (Layout, Main) with prose styling
  └── NewsletterForm.tsx # Buttondown form (hidden until username set)

lib/                  # Utilities
  ├── site.ts         # Site config: URL, socials, Buttondown username
  ├── posts.ts        # Reads content/posts/*.md (gray-matter), drafts dev-only
  ├── markdown.ts     # unified pipeline: GFM, heading anchors, Shiki highlighting
  ├── og.tsx          # Shared next/og share-image layout
  └── utils.ts        # Tailwind utility functions (cn)

content/posts/        # Blog posts as Markdown with frontmatter
scripts/new-post.mjs  # `pnpm new-post "Title"` scaffolds a draft
docs/publishing.md    # Per-post publishing and cross-posting checklist
```

### Key Components

**Layout System** (`components/craft.tsx`):
- `Layout`: HTML wrapper with scroll-smooth behavior and no scrollbar styling
- `Main`: Content wrapper with Tailwind prose styling and custom typography classes
- `cn()`: Utility for merging Tailwind classes (also available in `lib/utils.ts`)

**Root Layout** (`src/app/layout.tsx`):
- Wraps all pages with Navbar, Footer, and Analytics
- Metadata configured for SEO (title, description, metadataBase)
- Uses `@/` path aliases for imports
- Footer component defined inline at bottom of file with copyright and LinkedIn link

**Navbar** (`src/app/components/Navbar.tsx`):
- Displays site title "TOFARA MUSUSA" with "Departure Mono" font
- Custom text shadow (0.5px 0.5px 0px #0043ff) and hover scale effect
- Links to home page

**Home Page** (`src/app/page.tsx`):
- Single-page layout covering About Me, What I Do, Technical Expertise, Work & Collaboration, Education, Ventures, Vision
- Direct content in TSX (no CMS or MDX)
- Links to LinkedIn and GitHub at the top

### Styling Approach

- Custom Tailwind prose utilities defined in `components/craft.tsx`
- Prose customizations: heading sizes, paragraph spacing, link styling (no underlines, color transitions)
- **Custom Color Palette**: Extensive custom colors defined in both `tailwind.config.ts` and `globals.css` including: amber, blue, pumpkin, flux, foam, enamel, cement, aluminum, ash, mud, clay, smoke, dark, soot, carbon, and more
- **Global Animations**: Three fade-in animations (fade-in, fade-in-2, fade-in-3) defined in `globals.css` with staggered delays for progressive content reveal
- **Typography**: Custom font configuration with "Departure Mono" for headings/navbar and "New York Large" for body text
- shadcn/ui configured with slate base color and CSS variables

### Configuration

- **Path Aliases**: `@/*` maps to root directory
- **shadcn/ui**: Components installed to `@/components`, utils to `@/lib/utils`, configured in `components.json`
- **TypeScript**: Strict mode enabled, using bundler module resolution

### Custom Utilities and Classes

Global utility classes defined in `globals.css`:
- `.no-scrollbar`: Hides scrollbar across all browsers
- `.header-title`: Responsive header sizing with text overflow handling
- `.bold-header`: Heavy font weight header with responsive sizing
- `.callout`: Styled callout boxes with left border
- `.inverse`: Inverted color scheme (swaps foreground/background)
- `.maxwidth`: Max-width container (1440px) with padding
- `.fade-in`, `.fade-in-2`, `.fade-in-3`: Staggered fade-in animations

### Responsive Design

Media queries at 767px (mobile) and 1115px (tablet):
- Mobile: Reduced padding, adjusted font sizes, normal text wrapping for headers
- Tablet: Footer switches to column layout

## Notes

- Home content is hardcoded in `page.tsx` - update directly for bio changes
- Routes: `/`, `/posts`, `/posts/[slug]` (static), `/projects`, `/hire`, plus generated `/rss.xml`, `/sitemap.xml`, `/robots.txt`, `/llms.txt` and OG images
- Canonical domain is https://tofaramususa.com (set in `lib/site.ts`); every post sets `alternates.canonical` so cross-posts point back here
- Posts are plain Markdown (not MDX) so the same HTML feeds the page and the RSS feed
- Global CSS styles bare `h1`, `footer` and `section` elements; use classes/divs on new pages accordingly
- Uses Vercel Analytics - ensure environment variables are set for production deployments
- Global styles use CSS variables extensively (defined in `globals.css`) for colors, with custom selection styling (white text on blue background)
