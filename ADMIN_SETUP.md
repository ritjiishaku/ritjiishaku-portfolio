# Admin CMS Setup (Supabase + Vercel)

This project includes a self-hosted admin dashboard at `/admin` backed by Supabase (Auth + Postgres + Storage) and deployed on Vercel with Astro server output.

## 1) Create Supabase project
1. Create a free project at https://supabase.com.
2. In **SQL Editor**, run the full migration: `supabase/schema.sql`.
   - Creates tables: `site_settings`, `clinical_profile`, `tracks`, `projects`, `posts`
   - Enables RLS (public read for published content, writes restricted to the single admin UID in `supabase/schema.sql`)
   - Creates public storage buckets: `project-images`, `cv-files`
   - Seeds your existing site settings, clinical profile, the Product Engineering / MVP track, projects, and 2 starter AI Automation posts

## 2) Create the admin user
1. In Supabase Dashboard go to **Authentication > Users**.
2. Create a user with your email + password (this is the only admin account).
3. Keep public sign-ups disabled unless they are required.
4. Admin access is restricted in the server to the same UID used by table and storage write policies (`404dd4aa-b21d-4b05-bcbe-6d0fb75f327c`). If you change admin accounts, update the UID in `src/lib/supabase.ts` and `supabase/schema.sql`. If you already ran an older version of the schema, rerun the RLS policy blocks from `supabase/schema.sql` in the SQL Editor to replace the broader `authenticated` policies.

## 3) Environment variables
Copy `.env.example` to `.env` and fill values from Supabase **Project Settings > API**:

```env
PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
```

- `PUBLIC_SUPABASE_URL` / `PUBLIC_SUPABASE_ANON_KEY`: used for public reads and auth.
- `SUPABASE_SERVICE_ROLE_KEY`: **server-only** (admin writes/uploads). Never expose to client code.

Add the same 3 variables in **Vercel Project Settings > Environment Variables** (Production + Preview).

## 4) Local development
```bash
npm install
npm run dev
```
- Public site: http://localhost:4321/
- Admin login: http://localhost:4321/admin/login

If env vars are missing, public pages fall back to the local defaults in `src/data/portfolio.ts` (so local builds still work).

## 5) What you can manage in `/admin`
- **Clinical Profile**: headline, subheadline, availability, snapshot cards, featured milestone, timeline, clinical CV PDF, optional headshot upload, and optional homepage testimonial.
- **Technical Tracks**: title, short title, hero headline, positioning summary, home description, tagline, availability badge, services (3 bullets), skills, CV label, and per-track PDF CV upload. The seeded CV URL still points to `ritji-ishaku-ai-automation-cv.pdf`; upload a Product Engineering / MVP CV PDF here when ready.
- **Projects**: create/edit/delete case studies per track, publish/draft toggle, cover + gallery image uploads, video/live/github/figma links, problem/solution/result, testimonial.
- **Posts**: create/edit/delete Markdown blog posts in the shared `clinical` / `ai-automation` blog, formatting toolbar and live preview, publish/draft toggle, publish date, SEO fields.
- **Settings**: name, email, WhatsApp, LinkedIn, site URL, OG image.

## 6) Deploy (Vercel)
- The repo is configured with `@astrojs/vercel` and `output: "server"`.
- Push to GitHub and import in Vercel (framework: Astro).
- Ensure the 3 env vars are set in Vercel, then deploy.
- After changing env vars or schema, redeploy.

## Notes
- Uploaded files go to Supabase Storage buckets (`project-images`, `cv-files`). Max 5MB per file (images: png/jpg/webp, CVs: pdf). The clinical headshot is stored in `project-images`.
- The schema adds optional `clinical_profile.headshot_url` and `clinical_profile.testimonial` fields; rerun `supabase/schema.sql` to add them to an existing project.
- Public pages read live data from Supabase when env vars are present; otherwise they use local fallback content.
- `/admin` and mutating API routes are protected by server-side session checks (HTTP-only cookies).
