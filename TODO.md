# TODO

Progress tracker for portfolio improvements. Item numbers never change or get reused (refer to items by their `#N` even after moving to Done).

## Conventions

All future update/improvement requests must be added here in this exact format (also enforced in `AGENTS.md` → **Progress tracking**):

- **Priorities:** `P1` = user-facing bugs/correctness, `P2` = features & UX, `P3` = performance/polish passes.
- **Numbering:** `N` is the next unused integer above the highest number ever used in Backlog or Done. Never renumber or reuse numbers; item numbers stay stable after moving to Done.
- **Done when:** concrete, verifiable acceptance criteria that must be true before moving to `## Done`.
- **Surfaces:** main files/routes to inspect or update (non-exhaustive).
- **Completing:** move the item to `## Done` as `- [x]`, and note completion date + short summary / PR.

New-item template:

```markdown
- [ ] **N. Short title** — `P1|P2|P3`
  - Scope: what to change and why (1–2 sentences).
  - Done when:
    - Verifiable criterion 1.
    - Verifiable criterion 2 (include desktop/mobile or `npm run build` check when relevant).
  - Surfaces: `path/to/file.ts`, `/route-path`.
```

## Backlog

- [ ] **27. Verify Vercel Speed Insights after deployment** — `P3`
  - Scope: Remove the obsolete manual `/_vercel/insights/script.js` reference and rely on the official Astro component.
  - Done when:
    - After deployment, the obsolete 404 request is gone and `/_vercel/speed-insights/script.js` still returns HTTP 200.
    - The Vercel dashboard continues receiving Speed Insights events.
  - Surfaces: `src/layouts/Layout.astro`, Vercel project dashboard.

## Done

- [x] **29. Remove repeated navigation destinations** — `P2` (2027-01-01)
  - Note: Removed the duplicate home link from the public footer and the repeated category link from blog posts. The admin login brand is no longer a second portfolio link, and the admin sidebar brand now leads to the dashboard instead of duplicating “View portfolio.” (`src/components/shared/Footer.astro`, `src/pages/blog/[slug].astro`, `src/pages/admin/login.astro`, `src/layouts/AdminLayout.astro`)

- [x] **28. Remove Clinical Profile nav link** — `P2` (2027-01-01)
  - Note: Removed the redundant Clinical Profile link from the clinical navbar; the Experience, Career Direction, and Writing links remain in desktop and mobile menus. (`src/components/shared/Navbar.astro`)

- [x] **26. Prevent narrow-screen overflow in clinical admin** — `P2` (2027-01-01)
  - Note: The clinical-experience JSON field label wraps within the form width instead of expanding past the viewport. Confirmed no horizontal overflow at 320px in browser testing. (`src/pages/admin/clinical.astro`)

- [x] **25. Restore the live clinical profile image** — `P1` (2027-01-01)
  - Note: Configured Astro's Vercel adapter to use Vercel Image Optimization instead of the production `/_image` route, which returned 404. Verified the live CMS portrait loads through `/_vercel/image` with HTTP 200 and nonzero dimensions on desktop and mobile; `npm run build` passes. (`astro.config.mjs`, `src/components/clinical/ClinicalHero.astro`)

- [x] **24. Progressive disclosure for longer case-study lists** — `P2` (2027-01-01)
  - Note: The track page now shows four case studies initially, with an accessible “Show N more” control for longer lists; the heading now accurately describes the full collection. Filters reveal all matches, counts and URL sync remain correct, and resetting returns to the four-card preview. Existing Clinical/AI writing and related-case-study “view all” links remain. Browser-tested expansion with a simulated over-cap list plus category filtering/reset; `npm run build` passes. (`src/components/works/CaseStudiesGrid.astro`)

- [x] **23. Refine clinical and healthcare-product funnels** — `P2` (2027-01-01)
  - Note: Clinical hero and navigation now share the contact path, with role fit and availability clear above the fold; the technical cross-link follows the clinical contact section. Product Engineering copy names healthcare founders/clinical teams and the workflow problem, with case studies as proof and its unrelated CV CTA removed. Contact prompts request relevant context. Updated the fallback, SQL seed/migration, and live Supabase records; clarified planned nurse anaesthesia training rather than presenting it as a current credential. `npm run build` passes; browser-verified at 390px (mobile CTAs 335px wide) and 1440px (compact desktop actions). (`src/data/portfolio.ts`, `supabase/schema.sql`, `src/components/clinical/ClinicalHero.astro`, `src/components/shared/Navbar.astro`, `src/components/works/TrackHero.astro`, `src/pages/index.astro`, `src/pages/works/[slug].astro`, `src/pages/api/admin/clinical.ts`)

- [x] **22. Simplify and full-width mobile calls to action** — `P2` (2027-01-01)
  - Note: The hero now gives the filled primary CTA priority and keeps case-study/CV links quieter; all three fill the mobile content width. Case-study actions stack full-width on mobile with “Read Case Study” prominent and external links subdued. Browser-verified at 390px (hero 335px; card actions 293px within card padding); desktop layout stays compact. `npm run build` passes. (`src/components/works/TrackHero.astro`, `src/components/works/CaseStudiesGrid.astro`)

- [x] **21. Match category and tag dropdown sizing on mobile** — `P2` (2027-01-01)
  - Note: Mobile category and tag selects now share the same full width, 44px height, padding, white fill, and typography. Desktop category chips and compact tag dropdown remain unchanged. Browser-checked both controls at 390px (same 334.7px width) and desktop visibility; `npm run build` passes. (`src/components/works/CaseStudiesGrid.astro`)

- [x] **20. Use a category dropdown for mobile case-study filters** — `P2` (2027-01-01)
  - Note: Mobile now shows a labeled category dropdown with All, Full-stack, Front-end, Back-end, and AI Automation; desktop retains the existing chip controls. Category selection shares the existing filtering and URL-sync logic. Verified mobile/desktop visibility, Full-stack selection (3 of 4 cards), URL update, and `npm run build`. (`src/components/works/CaseStudiesGrid.astro`)

- [x] **19. Restrict admin access to the authorized Supabase user** — `P1` (2027-01-01)
  - Note: Admin sessions and password sign-ins now require the same user ID as the Supabase RLS policies; rejected accounts have cookies cleared and receive the generic login error. Documented that public sign-ups should remain disabled and that changing the admin requires updating both the server allowlist and RLS policies. (`src/lib/supabase.ts`, `src/pages/api/auth/login.ts`, `src/middleware.ts`, `ADMIN_SETUP.md`)

- [x] **10. Add Vercel Speed Insights for real-world Core Web Vitals** — `P3` (2027-01-01)
  - Note: Installed `@vercel/speed-insights` and added its Astro component to the public `Layout`, gated by `import.meta.env.PROD`; admin pages use a separate layout and remain excluded. Preserved the existing Vercel Web Analytics script. Enable Speed Insights in the Vercel project dashboard to collect production data. (`package.json`, `src/layouts/Layout.astro`)

- [x] **9. Add live image URL preview and validation in admin project form** - `P2` (2027-01-01)
  - Note: Verified/finished the existing #4 preview flow in `ProjectForm`: cover + gallery URLs use `normalizeImageUrl`, debounced input/paste preview updates, fixed-aspect containers, load/error inline warnings (broken/blocked/non-image URLs) that clear on successful load without blocking draft save. Small hardening: avoid redundant gallery re-renders and added per-card status `aria-live`. `npm run build` passes. (`src/components/admin/ProjectForm.astro`, `src/lib/images.ts`)

- [x] **8. Add case study social cards and related/next-prev navigation** - `P2` (2027-01-01)
  - Note: Added a dynamic 1200x630 case-study OG route at `/works/[slug]/[projectSlug]/og.png` and passed it to `Layout` with explicit `og:image` width/height. Case study detail now shows in-track previous/next links and a related case-studies section (same category/shared tags, excluding current, capped to 3) with responsive cards. `npm run build` passes. (`src/pages/works/[slug]/[projectSlug].astro`, `src/pages/works/[slug]/[projectSlug]/og.png.ts`, `src/layouts/Layout.astro`)

- [x] **5. Make the site slick and fast loading** — `P3` (2027-01-01)
  - Note: Short CDN caching + 30s `getContentBundle()` memoization already present; `src/middleware.ts` now skips CMS lookups and cache overrides for asset paths (`/_image`, static files, `sitemap.xml`, `og.png`) and only sets `Cache-Control: public, s-maxage=60, stale-while-revalidate=300` on public HTML 200s (verified `/admin/login`, `/api/admin/*`, redirects uncached). Self-hosted Latin woff2 subsets of Playfair Display + DM Sans in `public/fonts/` with `@font-face` in `src/styles/global.css` remove the render-blocking Google Fonts chain. `astro.config.mjs` allows `*.supabase.co` / `drive.google.com` / `lh3.googleusercontent.com`; `src/lib/images.ts` `isRemoteOptimizableImageUrl` gates Astro `<Image>` (WebP + `srcset` + `fetchpriority="high"` on LCP headshot/cover, lazy on cards) so the 1.95 MB CMS headshot now serves as ~20–57 KB WebP. Removed the duplicate back-to-top button/script from `Layout.astro` (single `ScrollControls.astro` with rAF-throttled scroll), made `.reveal` skip IntersectionObserver under reduced motion, and added a global `prefers-reduced-motion` rule. Mobile Lighthouse (production build, local server): `/` 70 → 98 (LCP 13.5s → 2.2s, FCP 2.1s → 1.5s, CLS 0, TBT 0ms); `/works/product-engineering` 95 → 98 (LCP 2.3s → 1.7s, CLS 0, TBT 0ms). `npm run build` passes.

- [x] **4. Fix Google Drive image links not previewing** — `P1` (2027-01-01)
  - Note: Added `src/lib/images.ts` (`extractGoogleDriveFileId`, `normalizeImageUrl`, `normalizeGalleryUrls`) converting `/file/d/<id>/...`, `open?id=`, `uc?id=`, `thumbnail?id=` and `drive.usercontent.google.com/download?id=` links to `https://drive.google.com/thumbnail?id=<id>&sz=w1600`; non-Drive and Supabase Storage URLs pass through unchanged. Applied to featured cards (`CaseStudiesGrid.astro`), detail hero + full-size cover link + `ogImageUrl` (`works/[slug]/[projectSlug].astro`), admin project cover/gallery previews (`ProjectForm.astro`), admin OG/headshot previews, and clinical headshot. `astro.config.mjs` allows `drive.google.com` in `image.remotePatterns`; `Layout.astro` omits fixed `og:image:width/height` for custom project/site OG images to avoid mismatched dimensions. Admin help text covers "Anyone with the link" sharing, Drive rate-limiting/non-1200×630 sizes, and recommends Supabase Storage for primary/OG images. Verified 12 URL formats + local dev HTML rendering with a real public Drive share ID and `npm run build`; live image-byte fetch from drive.google.com was blocked by the local network filter.

- [x] **3. Fix case study detail page showing the clinical navbar** — `P1` (2027-01-01)
  - Scope: `/works/[slug]/[projectSlug]` renders `<Layout>` without `trackPage`, so `Navbar` (and `Footer`) fall back to clinical mode.
  - Note: Case-study detail passes `trackPage` to `Layout`; navbar/footer render in track mode with “Discuss a project” CTA. Detail nav anchors resolve to `/works/<slug>#...`; logo links to track home; clinical pages unchanged. (`src/pages/works/[slug]/[projectSlug].astro`, `src/layouts/Layout.astro`, `src/components/shared/Navbar.astro`)

- [x] **7. Keep Clinical and Tech navbar contexts separate (no cross-context switch)** — `P2` (2027-01-01)
  - Scope: avoid distracting clients by not cross-linking Clinical and Tech contexts in the navbar. Track/case-study nav stays focused on track sections; clinical nav stays focused on clinical sections.
  - Note: Implemented per product decision (no cross-context navbar switch). Track/case-study navbar shows only track links; case-study detail anchor links resolve to `/works/<slug>#...`; clinical navbar unchanged. (`src/components/shared/Navbar.astro`, `src/layouts/Layout.astro`, `src/pages/works/[slug]/[projectSlug].astro`)

- [x] **6. Add a quick scroll-up floating button** — `P2` (2027-01-01)
  - Scope: floating "back to top" button that appears after scrolling.
  - Note: Added fixed back-to-top button in `Layout` (shown after 500px scroll), keyboard-accessible with `aria-label`/focus ring, 44×44px target, smooth-scroll respects `prefers-reduced-motion`; works on clinical and track/case-study pages. (`src/layouts/Layout.astro`)

- [x] **1. Categorise case studies / tech tracks** — `P2` (2027-01-01)
  - Scope: add one primary `category` per project (e.g. `Full-stack`, `Front-end`, `Back-end`, `AI Automation`) plus multi-select topic tags (reuse existing `Project.tags`, which already holds tech/topic tags like `Astro`/`Workflow Automation`, rather than adding a duplicate column), and filter chips on the existing tech track page. Keep `/works/product-engineering` as the track page and keep the `/works/ai-automation` → `/works/product-engineering` redirect (no separate track pages for categories).
  - Note: Added `category` to project type/defaults/content mapping + Supabase schema/seed/backfill; editable in admin project form/list and API payloads. Track page now has URL-synced category chips + tag filter (`?category=&tag=`), noscript fallback, reset/empty state, keyboard/focus styles. Verified by `npm run build` and local DOM checks (desktop/mobile layout, filter/reset/redirect). (`src/data/portfolio.ts`, `supabase/schema.sql`, `src/lib/content.ts`, `src/components/admin/ProjectForm.astro`, `src/pages/api/admin/projects/*`, `src/pages/admin/projects/index.astro`, `src/components/works/CaseStudiesGrid.astro`)

- [x] **2. Improve the tech page hero section** — `P2` (2027-01-01)
  - Scope: redesign/polish the `/works/[slug]` hero for stronger hierarchy, positioning clarity, and CTA visibility.
  - Note: Reworked `TrackHero.astro` with clearer value prop, primary “Discuss a project” CTA + secondary “View case studies” + CV link, and a capability/stack panel. Uses existing tokens/fonts/light scheme and focus-visible styles. Verified by `npm run build` and local layout checks at ~1440x900 and ~375x812 (CTA above fold, no horizontal overflow). (`src/components/works/TrackHero.astro`)

- [x] **17. Simplify the product-engineering hero** — `P2` (2027-01-01)
  - Scope: reduce competing labels and repeated service/stack content so the healthcare offer and primary actions are clearer.
  - Note: Removed the hero tagline/title eyebrow and detailed services/stack panel; kept the availability badge, positioning, two main actions, and tertiary CV link. (`src/components/works/TrackHero.astro`)

- [x] **18. Align product-engineering hero CTAs** — `P2` (2027-01-01)
  - Scope: give the primary contact and secondary case-study actions a clear, consistent layout across screen sizes.
  - Note: Kept the healthcare contact CTA prominent and placed the case-study action beside the tertiary CV link on mobile and desktop. (`src/components/works/TrackHero.astro`)
