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

## Case-study builds

- Use the reusable implementation prompt in `docs/case-study-agent-prompt.md` when asked to turn a project website into a portfolio case study.
- Verify project features and outcomes against the source repository and live product. Keep problem, solution, and result claims factual; omit unverified metrics, roles, and timelines.
- Keep each project consistent across the local fallback in `src/data/portfolio.ts`, the Supabase seed in `supabase/schema.sql`, and the live CMS record. Confirm the published project is included in the track's featured-card limit.
- Use a screenshot of the real product for the cover. Keep it 16:9, show the complete product navbar and hero, include hero-associated category cards when present, and leave visible breathing room below the hero/cards. Never crop important content.
- Check the cover in both the featured card and detail-page hero at desktop and mobile sizes. Verify the cover and project links load, then run `npm run build`.

## Progress tracking

- `TODO.md` is the single place to track improvement tasks and their status.
- **Every new update/improvement request must be added to `TODO.md` following the established item format** — do not leave requested tasks only in chat or scatter them across other `.md` files:
  - `- [ ] **N. Short title** — \`P1\` / \`P2\` / \`P3\`` with sub-bullets `Scope:`, `Done when:` (concrete, verifiable bullets), and `Surfaces:` (main files/routes).
  - `N` is the next unused integer above the highest number ever used in Backlog or Done; never renumber or reuse existing numbers.
  - Priorities: `P1` = user-facing bugs/correctness, `P2` = features & UX, `P3` = performance/polish.
- Keep item numbers stable even when items are completed: move completed items to `## Done` as `- [x]` with completion date and a short note (files/PR).
