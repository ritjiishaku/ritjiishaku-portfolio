# RITJI ISHAKU — PORTFOLIO WEBSITE
## AI Agent Build Instructions
### Version 4.0 | Clinical Profile + Four Technical Tracks
### Updated: December 2026

---

## 0. AGENT RULES — READ FIRST

These instructions are authoritative for the **current** website. Older versions (v3.1 and earlier) described a single-page, blue-accent AI-automation landing page and are obsolete. Do not restore those components, copy, or colours.

- Framework: **Astro 5** + **Tailwind CSS 3**
- Deploy target: **Vercel** (static output)
- Language: **English**
- No backend, no database, no authentication. Static output only.
- Mobile-first: design at 375px first, then scale up.
- All content is driven from `src/data/portfolio.ts` — do not hardcode profile, track, service, skill, or case-study copy into components.

---

## 1. PROJECT IDENTITY

| Field | Value |
|---|---|
| Name | Ritji Ishaku |
| Active clinical title | RN — Site Medic & Aspiring Nurse Anaesthetist |
| Future clinical title (ready to toggle) | RN, RNA — Registered Nurse Anaesthetist |
| Brand subtitle (derived from active profile) | `RN · Site Medic & Aspiring Nurse Anaesthetist` |
| Website / canonical host | `https://www.ritjiishaku.com` |
| Email | ritjiishaku@gmail.com |
| Phone / WhatsApp | +2349064957884 (`https://wa.me/2349064957884`) |
| LinkedIn | https://www.linkedin.com/in/ritjiishaku |
| GitHub | https://github.com/ritjiishaku |
| Calendly | https://calendly.com/ritjiishaku |
| Contact form endpoint | Formspree (`https://formspree.io/f/mvzdeljo`) |

Clinical authority comes first. Technical disciplines are presented as supporting capabilities, not as the primary identity.

---

## 2. SINGLE SOURCE OF TRUTH — `src/data/portfolio.ts`

| Export | Purpose |
|---|---|
| `SITE_CONFIG` | Global identity and contact details (no `brandSubtitle`) |
| `currentProfile` | Live RN clinical profile |
| `rnaProfile` | Prepared future RN, RNA profile |
| `activeProfile` | **The profile rendered site-wide.** Change this one line to `rnaProfile` when qualified; metadata, brand subtitle, hero, snapshot, timeline, CV, and JSON-LD follow automatically |
| `ACCENT_THEMES` | Track-scoped Tailwind class tokens (teal, rose, indigo, violet, emerald) |
| `TECHNICAL_TRACKS` | The four technical track pages and their case studies |
| `getTrackBySlug`, `getOtherTracks` | Track lookup helpers |

`ClinicalProfile` includes `brandSubtitle`, `roleLabel`, `availabilityBadge`, `metaTitle`, `metaDescription`, `eyebrow`, `headline`, `headlineAccent`, `subheadline`, `verificationBullets`, `cvPath`, `cvLabel`, `snapshot`, `milestone`, `timelineHeading`, `timelineSubtext`, `timeline`, and `beyondClinicalIntro`.

`Project` supports `coverImage`, `galleryImages`, `videoUrl` (YouTube/Loom embed URLs — no local MP4s), `liveUrl`, `githubUrl`, `figmaUrl`, `testimonial`, `role`, `timeline`, and `status: 'coming-soon'`.

---

## 3. ROUTES & FILE STRUCTURE

```
public/
├── favicon.ico                     "RI" on #0A2540
├── favicon.svg                     "RI" on #0A2540
├── apple-touch-icon.png            180×180
├── robots.txt                      Disallows /success, links sitemap
├── sitemap.xml                     Indexable routes only
├── og/og-social-preview.png        1200×630 clinical social card
├── bg/bg-grid-overlay.svg          Hero grid texture
├── icons/                          SVG icons
├── cv/                             CV PDFs (see .gitkeep)
└── images/projects/                Case-study cover SVGs

src/
├── layouts/Layout.astro            <head>, fonts, SEO, JSON-LD, Navbar, Footer, reveal JS
├── pages/
│   ├── index.astro                 Clinical profile homepage
│   ├── success.astro               Contact form confirmation (noindex)
│   └── works/[slug].astro          Static paths for the 4 technical tracks
├── components/
│   ├── clinical/
│   │   ├── ClinicalHero.astro      Badge, H1, subheadline, CV + track CTAs, verification line
│   │   ├── ClinicalSnapshot.astro  4 credential/readiness cards
│   │   ├── ClinicalMilestone.astro Featured EVD preparedness briefing
│   │   ├── CareerRoadmap.astro     Timeline (#roadmap)
│   │   └── BeyondClinical.astro    4 track directory (#technical-works)
│   ├── works/
│   │   ├── TrackHero.astro         Back link, badge, H1, CV + booking CTAs
│   │   ├── TrackStack.astro        Services + skills/stack
│   │   ├── CaseStudiesGrid.astro   Case-study cards, video/gallery/testimonial support
│   │   └── TrackSwitcher.astro     Links to other 3 tracks
│   └── shared/
│       ├── Navbar.astro            Fixed nav + mobile overlay menu
│       ├── Footer.astro            3-column footer with track + social links
│       ├── ContactSection.astro    Formspree form + direct channels (#contact)
│       ├── DownloadCVButton.astro  CV link with build-time existence fallback
│       └── TrackIcon.astro         Inline SVG icons for clinical + 4 tracks
├── data/portfolio.ts
└── styles/global.css
```

---

## 4. DESIGN SYSTEM

### 4.1 Colour Palette (light mode locked)

`:root` must keep `color-scheme: light only;` as its first rule. Never use pure black (`#000000`).

| Token | Hex | Use |
|---|---|---|
| `navy` | `#0A2540` | Hero sections, contact card, headings |
| `navy-deep` | `#071C30` | Footer |
| `off-white` | `#F7F9FC` | Page background, alternating sections |
| `white` | `#FFFFFF` | Cards, elevated surfaces |
| `muted` | `#475569` | Body subtext (WCAG AA on light surfaces) |
| `blue` | `#388BFD` | Legacy token retained in Tailwind config |
| `teal` | Tailwind teal scale (`600`/`300`) | Primary clinical accent, CTAs, highlights |
| `green` | `#1D9E75` | Legacy token retained |
| `red-soft` | `#D85A30` | Legacy token retained |

Track accents (`ACCENT_THEMES`): UX/UI = `rose`, Software Engineering = `indigo`, AI Automation = `violet`, Data Engineering = `emerald`, Clinical = `teal`. Accents are scoped to their track cards/hero badges; the global brand accent is teal.

### 4.2 Typography

Only two Google Fonts, with required fallback stacks:
- Display: `'Playfair Display', 'Georgia', 'Times New Roman', serif` — headings, name logo, hero headlines
- Body/UI: `'DM Sans', 'Helvetica Neue', 'Arial', system-ui, sans-serif` — all body text, labels, buttons, chips, navigation

H1: 32px mobile → 50px desktop, Playfair 700, line-height 1.15.
Body: 14–18px DM Sans, line-height 1.65–1.75. Cap long paragraphs (`max-width: 65ch`, `.section-content: 640px`).

### 4.3 Spacing & Layout

- 4px base unit; container `max-width: 1100px` (`max-w-container`), horizontal padding 20px mobile / 32px desktop.
- Section padding: `py-12`/`py-16`/`py-20` depending on section; hero top padding `pt-[124px]`–`pt-[148px]` clears the fixed navbar.
- Cards: `rounded-[12px]`–`rounded-[16px]`, `border border-slate-200`, `shadow-xs`/`shadow-sm`, optional 2px accent top border.

### 4.4 Motion

- `.reveal` / `.reveal.visible` with IntersectionObserver (threshold 0.08) in `Layout.astro`; `.reveal-delay-1..3` for staggered cards.
- `<noscript>` fallback and `prefers-reduced-motion` rule keep content visible when JS is unavailable or motion is reduced.
- Mobile menu: opacity + `translateY(-12px → 0)`, 0.25s ease, staggered link fade-in; hidden with `visibility: hidden` when closed so closed links are not tabbable.
- No parallax, looping animations, counters, or typewriter effects.

### 4.5 Accessibility

- WCAG AA contrast: light-surface muted text `#475569`, dark-footer small text minimum `text-white/60`.
- `:focus-visible` outlines on interactive controls (skip link, buttons, mobile menu links/toggles).
- `<header>`, `<nav aria-label="Main navigation">`, `<main id="main-content">`, `<section>`, `<footer>`, one `<h1>` per page.
- Skip-to-content link in `Layout.astro`.

---

## 5. COMPONENT ORDER

**Homepage (`src/pages/index.astro`)**
`<Navbar />` → `ClinicalHero` → `ClinicalSnapshot` → `ClinicalMilestone` → `CareerRoadmap` (`#roadmap`) → `BeyondClinical` (`#technical-works`) → `ContactSection` (`#contact`) → `<Footer />`

**Track page (`src/pages/works/[slug].astro`)**
`<Navbar solid />` → `TrackHero` → `TrackStack` → `CaseStudiesGrid` → `TrackSwitcher` → `<Footer />`

**Success page (`src/pages/success.astro`)**
`<Navbar solid />` → confirmation card → `<Footer />`; marked `noindex` and excluded from `sitemap.xml`.

---

## 6. SEO & ASSETS

- `Layout.astro` emits canonical URL, Open Graph + Twitter card tags (1200×630 OG image), Schema.org `Person` JSON-LD (with `hasCredential` and `alumniOf`), and `noindex` support.
- `astro.config.mjs`: `output: 'static'`, `site: 'https://www.ritjiishaku.com'`, Tailwind integration.
- `DownloadCVButton.astro` checks `public/` at build time; if a track-specific CV PDF is absent, it falls back to `activeProfile.cvPath` with the clinical CV label so no download 404s. Add the missing PDFs named in `public/cv/.gitkeep` to activate per-track downloads.
- All images use `loading="lazy"`; icons are inline SVG or `fill/stroke="currentColor"` files.

---

## 7. COMMANDS & DEPLOY

| Command | Action |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Local dev server at `localhost:4321` |
| `npm run build` | Static production build to `./dist/` |
| `npm run preview` | Preview the production build |

Deploy `dist/` to Vercel as a static site; set the custom domain to `www.ritjiishaku.com` with a redirect from the apex.

---

## 8. FINAL CHECKLIST

- [ ] `npm run build` succeeds with 6 routes (`/`, `/success`, 4 `/works/[slug]`).
- [ ] All internal links resolve to generated routes or files in `public/`.
- [ ] Content comes from `activeProfile` / `TECHNICAL_TRACKS`, not hardcoded copy.
- [ ] `color-scheme: light only` remains the first `:root` rule.
- [ ] All interactive elements have visible focus styles and ≥44px tap targets.
- [ ] No render-blocking third-party widgets (Calendly uses plain links).
- [ ] `robots.txt`, `sitemap.xml`, OG image, and apple-touch-icon are present.
