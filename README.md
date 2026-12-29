# Mercan Brilliant Schools Website

Official website for **Mercan Brilliant Schools** (Dopemu, Agege & Ayobo, Lagos, Nigeria).

Built with Next.js (App Router), TypeScript, Tailwind CSS v4, and configured for Cloudflare deployment via OpenNext.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + CSS theme tokens
- **Icons:** Phosphor Icons (`@phosphor-icons/react`)
- **Package manager:** pnpm
- **Deployment:** Cloudflare Workers / OpenNext (`@opennextjs/cloudflare`, Wrangler)

## Project Structure

```text
app/                    # App Router pages, layout, metadata routes
  about/                # About page
  academics/            # Academics / curriculum page
  admissions/           # Admissions + application form
  contact/              # Contact / visit campus page + map
  news/                 # News & events listing
  news/[slug]/          # News article page
  student-life/         # Student life page
  sitemap.ts            # Sitemap.xml route
  robots.ts             # Robots.txt route
components/             # Reusable UI components
lib/site.ts             # Site config/content (name, contacts, branches, news, FAQs, etc.)
public/images/          # Organized static assets
  branding/             # Logo assets
  campus/               # Campus/building images
  gallery/              # Gallery photos/videos
  leadership/           # Leadership/staff photos
open-next.config.ts     # OpenNext Cloudflare config
wrangler.jsonc          # Wrangler/Cloudflare Worker config
```

## Pages

- `/` — Home
- `/about` — About, history/story, leadership, campuses
- `/academics` — Academics and curriculum
- `/admissions` — Admission process and application form
- `/student-life` — Student life and gallery
- `/news` — News and events
- `/news/[slug]` — Individual news article
- `/contact` — Contact details, campus map, contact form
- `/sitemap.xml` — Sitemap
- `/robots.txt` — Robots rules

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm

### Install

```bash
pnpm install
```

### Run locally

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
pnpm dev        # Start Next.js dev server
pnpm build      # Production build
pnpm start      # Start production server
pnpm lint       # Run ESLint

pnpm preview    # Build with OpenNext and preview on Cloudflare locally
pnpm deploy     # Build with OpenNext and deploy to Cloudflare
pnpm upload     # Build with OpenNext and upload
pnpm cf-typegen # Generate Cloudflare env types
```

## Environment Variables

Create a `.env.local` file when needed:

```bash
NEXT_PUBLIC_SITE_URL=https://mercanbrilliantschools.com.ng
```

`NEXT_PUBLIC_SITE_URL` is used for metadata base URL, sitemap, and robots.

## Cloudflare / OpenNext

This project is configured for Cloudflare using OpenNext.

1. Install dependencies:
   ```bash
   pnpm install
   ```
2. Log in to Cloudflare (first time):
   ```bash
   pnpm wrangler login
   ```
3. Preview locally:
   ```bash
   pnpm preview
   ```
4. Deploy:
   ```bash
   pnpm deploy
   ```

> If Wrangler/OpenNext local preview fails due to pnpm build script restrictions, run `pnpm approve-builds` and allow required dependencies (e.g. `workerd`, `esbuild`).

## Content Updates

Most site-wide content is managed in:

- `lib/site.ts` — school name, contact details, branch/campus info, nav items, stats, testimonials, news items, FAQs.

Brand/theme tokens are in:

- `app/globals.css` — MBS color tokens and shared UI styles.

Key brand colors:

- Primary Green: `#01923F`
- Deep Navy/Purple: `#20104A`
- Accent Orange: `#F57C00`
- Near Black: `#0B080A`
- White: `#FFFFFF`

## SEO

- Global metadata is configured in `app/layout.tsx`.
- Per-page metadata is defined in page files.
- `app/sitemap.ts` generates `sitemap.xml`.
- `app/robots.ts` generates `robots.txt`.

## Assets

Store static files in `public/images/` by category (`branding`, `campus`, `gallery`, `leadership`) to keep the public folder organized.

## Notes

- The app uses `pnpm`; avoid committing `package-lock.json`.
- `.open-next/` and `.wrangler/` are build/deploy artifacts and are gitignored.
- The school portal link points to: `https://portal.mercanbrilliantschools.com.ng`.
