# Ritji Ishaku — Portfolio

Server-rendered Astro 5 + Tailwind CSS portfolio with a Supabase-backed CMS. The clinical profile (`/`) is the primary entry point, with four data-driven technical track pages (`/works/[slug]`) and individual case-study pages. Public pages read live content from Supabase at request time and fall back to local defaults in `src/data/portfolio.ts` when env vars are absent.

For Supabase, admin account, environment variables, and Vercel deployment setup, see **[ADMIN_SETUP.md](./ADMIN_SETUP.md)**.

## Routes

- `/` — Clinical homepage: profile, availability, snapshot, featured EVD regulatory briefing, career timeline, and technical track directory.
- `/works/ux-ui` — UX/UI Design case studies.
- `/works/software-engineering` — Software Development & Engineering case studies.
- `/works/ai-automation` — AI Automation case studies.
- `/works/data-engineering` — Data Engineering case studies.
- `/works/[slug]/[projectSlug]` — Individual case-study page for each published project.
- `/blog` — Shared writing index.
- `/blog/clinical`, `/blog/ai-automation` — Category-filtered views (old `?category=` links redirect here).
- `/blog/[slug]` — Individual post page (Markdown rendered server-side).
- `/blog/[slug]/og.png` — Dynamically generated 1200×630 social card per post.
- `/success` — Contact form confirmation page.
- `/admin` — Self-hosted CMS dashboard (login at `/admin/login`), covering clinical profile, technical tracks, projects, posts, and site settings.

## Content sources

- `src/data/portfolio.ts` — local single source of truth and fallback content (`SITE_CONFIG`, `activeProfile`, `TECHNICAL_TRACKS`, `BLOG_POSTS`, and the `Project` / `BlogPost` schemas).
- `supabase/schema.sql` — Postgres tables, RLS policies, storage buckets, and seed data for live CMS content.
- `src/lib/content.ts` — maps Supabase rows into the same types as `src/data/portfolio.ts`, falling back to local defaults when Supabase is unavailable.
- `activeProfile` is the single source of truth for the clinical profile rendered site-wide (RN, RNA — Registered Nurse Anaesthetist); brand subtitle, metadata, hero, timeline, CV, and structured data all follow from it.
- `TECHNICAL_TRACKS` defines each track's `services`, `cvPath`, `calendlyUrl`, `skills`, and `projects`.
- `Project` supports `coverImage`, `galleryImages`, `videoUrl` (YouTube/Loom embed URLs, no local MP4s), `liveUrl`, `githubUrl`, `figmaUrl`, and `testimonial`.

Case-study cards and detail pages render cover images, screenshots, embedded YouTube/Loom demo videos, live/GitHub/Figma links, role/timeline, and testimonials whenever those fields are populated.

## Commands

| Command | Action |
| :------ | :----- |
| `npm install` | Install dependencies |
| `npm run dev` | Start local dev server at `localhost:4321` |
| `npm run build` | Build production server output to `./dist/` |
| `npm run preview` | Preview the production build locally |

`astro.config.mjs` uses `output: 'server'` with `@astrojs/vercel`; Node 22.x is required (`package.json` engines).

## Assets & integrations

- CV PDFs: `public/cv/` holds the clinical CV. Track-specific PDFs can be uploaded through `/admin/tracks` to Supabase Storage (`cv-files`); until one is uploaded, its download button falls back to the clinical CV with the clinical label.
- Project media: local defaults in `public/images/projects/`; uploaded media lives in the Supabase Storage `project-images` bucket.
- SEO assets: `public/og/og-social-preview.png`, `public/apple-touch-icon.png`, `public/robots.txt`, and the dynamic `src/pages/sitemap.xml.ts` (includes published blog posts).
- Contact form posts to Formspree and redirects to `/success` (noindex); direct email, WhatsApp, LinkedIn, and Calendly links come from site settings / `SITE_CONFIG`.
