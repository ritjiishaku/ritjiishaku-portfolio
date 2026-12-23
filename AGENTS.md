# Ritji Ishaku — Portfolio

## Architecture

- **Astro 5** + **Tailwind CSS 3**, deployed to **Vercel** with `output: 'server'` (`@astrojs/vercel`).
- **Supabase** powers a self-hosted CMS at `/admin` (Auth + Postgres + Storage). Public pages read live CMS content per request and fall back to local defaults in `src/data/portfolio.ts` when env vars are absent.
- Server-only admin writes/uploads use `SUPABASE_SERVICE_ROLE_KEY`; `/admin` and `/api/admin` are protected by session checks in `src/middleware.ts`. See `ADMIN_SETUP.md` for setup and `README.md` for routes and commands.

## Source of truth

- `src/data/portfolio.ts` — default profile, tracks, case studies, and `SITE_CONFIG` (local fallback / seeded content).
- `supabase/schema.sql` — tables, RLS, storage buckets, and seed data.
- `src/lib/content.ts` — maps Supabase rows into the same types used by `src/data/portfolio.ts`, with local fallbacks.
- `src/lib/supabase.ts` — public, admin, and session clients.

## Routes

- `/` — clinical homepage; `/works/[slug]` — technical track; `/works/[slug]/[projectSlug]` — case study; `/success` — contact confirmation (noindex).
- `/admin` — CMS dashboard (`/admin/login`, `/admin/clinical`, `/admin/tracks`, `/admin/projects`, `/admin/settings`); `/api/*` — auth, upload, and admin mutations.

## Conventions

- Keep design tokens, light-only `color-scheme`, Playfair Display + DM Sans typography, and accessibility rules in `src/styles/global.css` and `tailwind.config.mjs`.
- Do not expose `SUPABASE_SERVICE_ROLE_KEY` to client code; check `src/middleware.ts` when adding admin routes or APIs.
- Store uploaded media in Supabase Storage (`project-images`, `cv-files`), not `public/`.
