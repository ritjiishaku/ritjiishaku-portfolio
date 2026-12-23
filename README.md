# Ritji Ishaku — Portfolio

Astro + Tailwind CSS static portfolio with the clinical profile (`/`) as the primary entry point and four data-driven technical track pages (`/works/[slug]`).

## Routes

- `/` — Clinical homepage: profile, availability, snapshot, featured EVD regulatory briefing, career timeline, and technical track directory.
- `/works/ux-ui` — UX/UI Design case studies.
- `/works/software-engineering` — Software Development & Engineering case studies.
- `/works/ai-automation` — AI Automation case studies.
- `/works/data-engineering` — Data Engineering case studies.
- `/success` — Contact form confirmation page.

## Single Source of Truth

All profile, contact, track, service, skill, CV, and case-study content lives in `src/data/portfolio.ts`.

- `SITE_CONFIG` — global identity and contact details (email, LinkedIn, WhatsApp, website).
- `activeProfile` — the profile rendered site-wide (currently `currentProfile`: RN — Site Medic & Aspiring Nurse Anaesthetist). To switch to the prepared `rnaProfile` (RN, RNA — Registered Nurse Anaesthetist), change this one export; brand subtitle, metadata, hero, timeline, CV, and structured data follow automatically.
- `TECHNICAL_TRACKS` — the four technical tracks, each with `services`, `cvPath`, `calendlyUrl`, `skills`, and `projects`.
- `Project` schema supports `coverImage`, `galleryImages`, `videoUrl` (YouTube/Loom embed URLs, no local MP4s), `liveUrl`, `githubUrl`, `figmaUrl`, and `testimonial`.

Case-study cards render cover images, screenshots, embedded YouTube/Loom demo videos, live/GitHub/Figma links, role/timeline, and testimonials whenever those fields are populated.

## Commands

| Command | Action |
| :------ | :----- |
| `npm install` | Install dependencies |
| `npm run dev` | Start local dev server at `localhost:4321` |
| `npm run build` | Build production site to `./dist/` |
| `npm run preview` | Preview the production build locally |

## Assets

- CV PDFs: `public/cv/` (clinical CV included; add track-specific PDFs referenced by `cvPath`). Until a track-specific PDF is added, its download button falls back to the clinical CV.
- Project media: `public/images/projects/`.
- SEO assets: `public/og/og-social-preview.png`, `public/apple-touch-icon.png`, `public/robots.txt`, `public/sitemap.xml`.
- Contact form posts to Formspree and redirects to `/success` (noindex); direct email, WhatsApp, LinkedIn, and Calendly links come from `SITE_CONFIG`.
