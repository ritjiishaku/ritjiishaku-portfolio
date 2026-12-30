-- Ritji Ishaku Portfolio CMS schema
-- Run this in Supabase SQL Editor (or via migration tooling).

create extension if not exists pgcrypto;

-- =========================
-- TABLES
-- =========================

create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  linkedin_url text,
  whatsapp_url text,
  whatsapp_display text,
  site_url text,
  og_image_url text,
  custom_fields jsonb not null default '[]'::jsonb,
  custom_sections jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.clinical_profile (
  id uuid primary key default gen_random_uuid(),
  active_title text,
  role_label text,
  eyebrow text,
  headline text,
  headline_accent text,
  subheadline text,
  availability_badge text,
  cv_url text,
  cv_label text,
  headshot_url text,
  testimonial jsonb,
  meta_title text,
  meta_description text,
  verification_bullets jsonb not null default '[]'::jsonb,
  snapshot_cards jsonb not null default '[]'::jsonb,
  education jsonb not null default '[]'::jsonb,
  clinical_experience jsonb not null default '[]'::jsonb,
  featured_milestone jsonb not null default '{}'::jsonb,
  timeline_heading text,
  timeline_subtext text,
  timeline jsonb not null default '[]'::jsonb,
  beyond_clinical_intro text,
  custom_fields jsonb not null default '[]'::jsonb,
  custom_sections jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.clinical_profile add column if not exists headshot_url text;
alter table public.clinical_profile add column if not exists testimonial jsonb;
alter table public.clinical_profile add column if not exists education jsonb not null default '[]'::jsonb;
alter table public.clinical_profile add column if not exists clinical_experience jsonb not null default '[]'::jsonb;
alter table public.projects add column if not exists external_case_study_url text;

create table if not exists public.tracks (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  short_title text,
  tagline text,
  accent_color text not null default 'teal',
  availability_badge text,
  hero_headline text,
  positioning_summary text,
  home_description text,
  services jsonb not null default '[]'::jsonb,
  skills jsonb not null default '[]'::jsonb,
  calendly_url text,
  cv_url text,
  cv_label text,
  sort_order int not null default 0,
  custom_fields jsonb not null default '[]'::jsonb,
  custom_sections jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  track_slug text not null references public.tracks(slug) on delete cascade,
  slug text not null,
  title text not null,
  summary text,
  problem text,
  solution text,
  result text,
  role text,
  timeline text,
  tags jsonb not null default '[]'::jsonb,
  cover_image_url text,
  gallery_images jsonb not null default '[]'::jsonb,
  video_url text,
  live_url text,
  github_url text,
  figma_url text,
  external_case_study_url text,
  testimonial jsonb,
  status text,
  published boolean not null default false,
  sort_order int not null default 0,
  custom_fields jsonb not null default '[]'::jsonb,
  custom_sections jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (track_slug, slug)
);

create index if not exists projects_track_slug_idx on public.projects(track_slug);
create index if not exists projects_published_idx on public.projects(published);
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  body_markdown text not null default '',
  category text not null check (category in ('clinical', 'ai-automation')),
  cover_image_url text,
  published boolean not null default false,
  published_at timestamptz,
  seo_title text,
  seo_description text,
  custom_fields jsonb not null default '[]'::jsonb,
  custom_sections jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.site_settings add column if not exists custom_fields jsonb not null default '[]'::jsonb;
alter table public.site_settings add column if not exists custom_sections jsonb not null default '[]'::jsonb;
alter table public.clinical_profile add column if not exists custom_fields jsonb not null default '[]'::jsonb;
alter table public.clinical_profile add column if not exists custom_sections jsonb not null default '[]'::jsonb;
alter table public.tracks add column if not exists custom_fields jsonb not null default '[]'::jsonb;
alter table public.tracks add column if not exists custom_sections jsonb not null default '[]'::jsonb;
alter table public.projects add column if not exists custom_fields jsonb not null default '[]'::jsonb;
alter table public.projects add column if not exists custom_sections jsonb not null default '[]'::jsonb;
alter table public.posts add column if not exists custom_fields jsonb not null default '[]'::jsonb;
alter table public.posts add column if not exists custom_sections jsonb not null default '[]'::jsonb;

create index if not exists posts_category_published_idx on public.posts(category, published, published_at desc);

-- updated_at helper
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_site_settings_updated_at on public.site_settings;
create trigger set_site_settings_updated_at before update on public.site_settings for each row execute function public.set_updated_at();
drop trigger if exists set_clinical_profile_updated_at on public.clinical_profile;
create trigger set_clinical_profile_updated_at before update on public.clinical_profile for each row execute function public.set_updated_at();
drop trigger if exists set_tracks_updated_at on public.tracks;
create trigger set_tracks_updated_at before update on public.tracks for each row execute function public.set_updated_at();
drop trigger if exists set_projects_updated_at on public.projects;
create trigger set_projects_updated_at before update on public.projects for each row execute function public.set_updated_at();
drop trigger if exists set_posts_updated_at on public.posts;
create trigger set_posts_updated_at before update on public.posts for each row execute function public.set_updated_at();

-- =========================
-- RLS
-- =========================
alter table public.site_settings enable row level security;
alter table public.clinical_profile enable row level security;
alter table public.tracks enable row level security;
alter table public.projects enable row level security;
alter table public.posts enable row level security;

-- Public read (published/visible content)
drop policy if exists "Public read site_settings" on public.site_settings;
create policy "Public read site_settings" on public.site_settings for select using (true);
drop policy if exists "Public read clinical_profile" on public.clinical_profile;
create policy "Public read clinical_profile" on public.clinical_profile for select using (true);
drop policy if exists "Public read tracks" on public.tracks;
create policy "Public read tracks" on public.tracks for select using (true);
drop policy if exists "Public read published projects" on public.projects;
create policy "Public read published projects" on public.projects for select using (published = true);

drop policy if exists "Public read published posts" on public.posts;
create policy "Public read published posts" on public.posts for select using (published = true);

-- Admin-only writes (single admin account: 404dd4aa-b21d-4b05-bcbe-6d0fb75f327c).
drop policy if exists "Admin manage site_settings" on public.site_settings;
create policy "Admin manage site_settings" on public.site_settings
  for all to authenticated
  using (auth.uid() = '404dd4aa-b21d-4b05-bcbe-6d0fb75f327c'::uuid)
  with check (auth.uid() = '404dd4aa-b21d-4b05-bcbe-6d0fb75f327c'::uuid);
drop policy if exists "Admin manage clinical_profile" on public.clinical_profile;
create policy "Admin manage clinical_profile" on public.clinical_profile
  for all to authenticated
  using (auth.uid() = '404dd4aa-b21d-4b05-bcbe-6d0fb75f327c'::uuid)
  with check (auth.uid() = '404dd4aa-b21d-4b05-bcbe-6d0fb75f327c'::uuid);
drop policy if exists "Admin manage tracks" on public.tracks;
create policy "Admin manage tracks" on public.tracks
  for all to authenticated
  using (auth.uid() = '404dd4aa-b21d-4b05-bcbe-6d0fb75f327c'::uuid)
  with check (auth.uid() = '404dd4aa-b21d-4b05-bcbe-6d0fb75f327c'::uuid);
drop policy if exists "Admin manage projects" on public.projects;
create policy "Admin manage projects" on public.projects
  for all to authenticated
  using (auth.uid() = '404dd4aa-b21d-4b05-bcbe-6d0fb75f327c'::uuid)
  with check (auth.uid() = '404dd4aa-b21d-4b05-bcbe-6d0fb75f327c'::uuid);
drop policy if exists "Admin manage posts" on public.posts;
create policy "Admin manage posts" on public.posts
  for all to authenticated
  using (auth.uid() = '404dd4aa-b21d-4b05-bcbe-6d0fb75f327c'::uuid)
  with check (auth.uid() = '404dd4aa-b21d-4b05-bcbe-6d0fb75f327c'::uuid);

-- =========================
-- STORAGE BUCKETS
-- =========================
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('cv-files', 'cv-files', true)
on conflict (id) do nothing;

-- Storage policies (public read, admin-only write)
drop policy if exists "Public read project-images" on storage.objects;
create policy "Public read project-images" on storage.objects for select using (bucket_id = 'project-images');
drop policy if exists "Public read cv-files" on storage.objects;
create policy "Public read cv-files" on storage.objects for select using (bucket_id = 'cv-files');

drop policy if exists "Auth upload project-images" on storage.objects;
create policy "Auth upload project-images" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'project-images' and auth.uid() = '404dd4aa-b21d-4b05-bcbe-6d0fb75f327c'::uuid);
drop policy if exists "Auth update project-images" on storage.objects;
create policy "Auth update project-images" on storage.objects
  for update to authenticated
  using (bucket_id = 'project-images' and auth.uid() = '404dd4aa-b21d-4b05-bcbe-6d0fb75f327c'::uuid)
  with check (auth.uid() = '404dd4aa-b21d-4b05-bcbe-6d0fb75f327c'::uuid);
drop policy if exists "Auth delete project-images" on storage.objects;
create policy "Auth delete project-images" on storage.objects
  for delete to authenticated
  using (bucket_id = 'project-images' and auth.uid() = '404dd4aa-b21d-4b05-bcbe-6d0fb75f327c'::uuid);

drop policy if exists "Auth upload cv-files" on storage.objects;
create policy "Auth upload cv-files" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'cv-files' and auth.uid() = '404dd4aa-b21d-4b05-bcbe-6d0fb75f327c'::uuid);
drop policy if exists "Auth update cv-files" on storage.objects;
create policy "Auth update cv-files" on storage.objects
  for update to authenticated
  using (bucket_id = 'cv-files' and auth.uid() = '404dd4aa-b21d-4b05-bcbe-6d0fb75f327c'::uuid)
  with check (auth.uid() = '404dd4aa-b21d-4b05-bcbe-6d0fb75f327c'::uuid);
drop policy if exists "Auth delete cv-files" on storage.objects;
create policy "Auth delete cv-files" on storage.objects
  for delete to authenticated
  using (bucket_id = 'cv-files' and auth.uid() = '404dd4aa-b21d-4b05-bcbe-6d0fb75f327c'::uuid);

-- =========================
-- SEED DATA
-- =========================

insert into public.site_settings (name, email, linkedin_url, whatsapp_url, whatsapp_display, site_url, og_image_url)
select 'Ritji Ishaku', 'ritjiishaku@gmail.com', 'https://www.linkedin.com/in/ritjiishaku', 'https://wa.me/2349064957884', '+234 906 495 7884', 'https://www.ritjiishaku.com', 'https://www.ritjiishaku.com/og/og-social-preview.png'
where not exists (select 1 from public.site_settings);

insert into public.clinical_profile (
  active_title, role_label, eyebrow, headline, headline_accent, subheadline, availability_badge,
  cv_url, cv_label, headshot_url, testimonial, meta_title, meta_description, verification_bullets, snapshot_cards, education, clinical_experience, featured_milestone,
  timeline_heading, timeline_subtext, timeline, beyond_clinical_intro
)
select
  'RN, RNA · Registered Nurse Anaesthetist',
  'Ritji Ishaku, RN, RNA · Registered Nurse Anaesthetist',
  'Ritji Ishaku, RN, RNA · Registered Nurse Anaesthetist',
  'Safe perioperative care.',
  'Calm emergency response.',
  'Registered Nurse Anaesthetist with 7+ years of frontline acute, hospital, and emergency care experience across perioperative and high-risk settings.',
  'Available for Clinical Roles',
  'https://ritjiishaku.vercel.app/cv/ritji-ishaku-clinical-cv.pdf',
  'Download Clinical CV',
  '/images/ritjiishaku-profile.png',
  '{"quote":"Mr. Ritji Messiah Ishaku is well versed with the latest nursing skills in handling elective and emergency cases. He is very reliable, punctual, hardworking, and sincere to his nursing profession and duties.","author":"Dr. Girish Shastry, MBBS","role":"Medical Officer, Onshore Construction FZE · Dangote Fertiliser & Refinery Project, Lagos"}'::jsonb,
  'Ritji Ishaku, RN, RNA · Registered Nurse Anaesthetist',
  'Registered Nurse Anaesthetist with 7+ years of frontline acute, hospital, and emergency care experience across perioperative and high-risk settings.',
  '["Registered Nurse Anaesthetist (RN, RNA) · Active Practising Licence","7+ Years Frontline Clinical & Emergency Response Experience","Open to Hospital, Surgical & Academic Roles"]'::jsonb,
  '[{"value":"7+ Years","label":"Perioperative & emergency care"},{"value":"RN, RNA","label":"Registered Nurse Anaesthetist"},{"value":"Core Scope","label":"Anaesthesia, airway & resuscitation"},{"value":"Versatile Roles","label":"Hospitals, surgery & academia"}]'::jsonb,
  '[{"title":"Registered Nurse Anaesthetist (RN, RNA)","institution":"Jos University Teaching Hospital, Jos, Plateau State","detail":"Nurse Anaesthesia Training · Apr 2028 – Nov 2029"},{"title":"Registered Nurse (RN)","institution":"College of Nursing Mkar, Gboko, Benue State","detail":"Nov 2014 – May 2019 · Licensed Clinical Practice"},{"title":"Life Support & Safety Compliance","institution":"BLS / ALS & Industrial Health Readiness","detail":"OSHA, IMCA & SOLAS Operational Exposure"}]'::jsonb,
  '[{"role":"Site Medic","organization":"Sterling Oil Exploration & Energy Production Co. Ltd.","organizationUrl":"https://stoilmgt.com/","organizationNote":"Full-time","period":"Jun 2025 – Present · Agge Mouth, Bayelsa · On-site","highlights":["Deliver 24/7 acute, trauma, and emergency medical care in high-risk operational settings, including burns, fractures, chemical exposures, and decompression sickness.","Stabilize and monitor critically ill patients using advanced life support protocols while coordinating helicopter and boat medevac operations with HSE and rig crews.","Maintain OSHA, IMCA, and SOLAS-compliant clinical records, manage life-saving drug/AED inventories, and deliver BLS and emergency drill training to non-medical teams.","Lead occupational health screenings, hygiene inspections, and infectious disease preparedness in remote environments."]},{"role":"Site Medic","organization":"Onshore Construction FZE","organizationUrl":"https://www.onshoreconstruction.com/","organizationNote":"Dangote Refinery & Fertiliser Project","period":"Dec 2021 – May 2025 · Ibeju-Lekki, Lagos · On-site","highlights":["Delivered 24/7 emergency and primary medical care across ISO-certified EPC and oil & gas construction operations.","Assessed acute conditions, monitored vital signs and lung function, stabilized life-threatening emergencies, and led on-site emergency response teams.","Managed medical inventories, maintained compliant clinical records, and collaborated with multidisciplinary QHSE teams to uphold site safety standards."]}]'::jsonb,
  '{"eyebrow":"Featured Clinical Milestone","title":"Offshore & Maritime Ebola Virus Disease Preparedness Briefing","description":"Represented Tununak Oil and Gas Field and STOIL Management in delivering an operational EVD preparedness briefing to regulators including the Federal Ministry of Health, Port Health Services, WHO, and the Bayelsa State Ministry of Health.","stakeholders":["Federal Ministry of Health","Port Health Services","World Health Organization (WHO)","Bayelsa State Ministry of Health"]}'::jsonb,
  'Clinical & Academic Trajectory.',
  'Clinical anaesthesia, emergency response, and healthcare systems.',
  '[{"phase":"Experience","title":"Site Medic — Industrial, Construction & Oil & Gas Operations","description":"7+ years delivering frontline clinical care, trauma stabilization, occupational health, and emergency preparedness across diverse, high-risk environments.","highlights":["Sterling Oil Exploration & Energy Production Co. Ltd. (June 2025 — Present): 24/7 emergency response, air/sea medevac coordination, BLS/ALS protocols, and OSHA/IMCA/SOLAS-compliant EMR.","Onshore Construction Company Pvt. Ltd. (OCCPL Clinic, Lekki FTZ, Dec 2021 — May 2025): Continuous clinical support, trauma stabilization, and occupational health.","Famous Hospital, Ibeju-Lekki (Apr 2021 — Dec 2021) & Magani Clinic, Bauchi (Sept 2019 — Oct 2020): Acute and chronic hospital ward care."],"status":"current"},{"phase":"2028–2029","title":"Post-Basic Nurse Anaesthesia Residency","description":"18-month specialty clinical training in Northern Nigeria at Jos University Teaching Hospital, Jos, Plateau State.","status":"upcoming"},{"phase":"Postgraduate","title":"BNSc / MSc Health Informatics & PhD","description":"Focusing on AI applications in perioperative and critical care.","status":"future"}]'::jsonb,
  'I help startups go from idea to a working MVP in weeks—designing in Figma, building the full-stack product, and wiring in AI automations, so you can launch without juggling three hires.'
where not exists (select 1 from public.clinical_profile);

update public.clinical_profile
set education = '[{"title":"Registered Nurse Anaesthetist (RN, RNA)","institution":"Jos University Teaching Hospital, Jos, Plateau State","detail":"Nurse Anaesthesia Training · Apr 2028 – Nov 2029"},{"title":"Registered Nurse (RN)","institution":"College of Nursing Mkar, Gboko, Benue State","detail":"Nov 2014 – May 2019 · Licensed Clinical Practice"},{"title":"Life Support & Safety Compliance","institution":"BLS / ALS & Industrial Health Readiness","detail":"OSHA, IMCA & SOLAS Operational Exposure"}]'::jsonb,
    clinical_experience = '[{"role":"Site Medic (Onshore & Offshore)","organization":"Sterling Oil Exploration & Energy Production Co. Ltd.","period":"June 2025 – Present","summary":"24/7 emergency and primary healthcare in high-risk oil and gas environments.","highlights":["Rapid assessment and trauma management (burns, fractures, chemical exposure, offshore emergencies).","Emergency response leadership with HSE teams, rig personnel, and air/sea medevac units.","Advanced life support stabilisation in remote settings and audit-ready OSHA/IMCA/SOLAS records.","Occupational health programs, medical supply logistics, and staff first aid/CPR drills."]},{"role":"Onshore Nurse","organization":"Onshore Construction Company Pvt. Ltd. (OCCPL Clinic), Lekki FTZ","period":"Dec 2021 – May 2025","summary":"Continuous healthcare support for oil rig and construction personnel.","highlights":["Patient assessments, vital-sign monitoring, and treatment administration.","Workplace emergency response interventions and medical records management.","Health awareness promotion, medical supply management, and safety compliance."]},{"role":"Staff Nurse","organization":"Famous Hospital, Ibeju-Lekki, Lagos","period":"Apr 2021 – Dec 2021","summary":"Acute and chronic patient care in a clinical hospital setting.","highlights":["Wound care, aseptic dressing, and infection control procedures.","Medication administration and treatment-plan adherence.","Patient education on recovery and disease prevention."]},{"role":"Staff Nurse","organization":"Magani Clinic, Bauchi","period":"Sept 2019 – Oct 2020","summary":"Primary clinical care, patient assessment, and health education.","highlights":["Patient assessments, vital monitoring, and medication administration.","Assistance with diagnostic procedures.","Patient education on disease management and treatment adherence."]},{"role":"Early Clinical Experience (2014–2016)","organization":"Rotational Placements","period":"2014 – 2016","summary":"Rotational placements across general, psychiatric, and rehabilitation healthcare settings.","highlights":["NKST Rehabilitation Centre, Mkar","General Hospital, Gboko","Comprehensive Health Centre, Gboko","Federal Medical Centre, Makurdi – Psychiatric Unit"]}]'::jsonb
where education = '[]'::jsonb or clinical_experience = '[]'::jsonb;

update public.clinical_profile
set timeline = '[{"phase":"Experience","title":"Site Medic — Industrial, Construction & Oil & Gas Operations","description":"7+ years delivering frontline clinical care, trauma stabilization, occupational health, and emergency preparedness across diverse, high-risk environments.","highlights":["Sterling Oil Exploration & Energy Production Co. Ltd. (June 2025 — Present): 24/7 emergency response, air/sea medevac coordination, BLS/ALS protocols, and OSHA/IMCA/SOLAS-compliant EMR.","Onshore Construction Company Pvt. Ltd. (OCCPL Clinic, Lekki FTZ, Dec 2021 — May 2025): Continuous clinical support, trauma stabilization, and occupational health.","Famous Hospital, Ibeju-Lekki (Apr 2021 — Dec 2021) & Magani Clinic, Bauchi (Sept 2019 — Oct 2020): Acute and chronic hospital ward care."],"status":"current"},{"phase":"2028–2029","title":"Post-Basic Nurse Anaesthesia Residency","description":"18-month specialty clinical training in Northern Nigeria at Jos University Teaching Hospital, Jos, Plateau State.","status":"upcoming"},{"phase":"Postgraduate","title":"BNSc / MSc Health Informatics & PhD","description":"Focusing on AI applications in perioperative and critical care.","status":"future"}]'::jsonb
where timeline->0->>'phase' = 'Current';

insert into public.tracks (slug, title, short_title, tagline, accent_color, availability_badge, hero_headline, positioning_summary, home_description, services, skills, calendly_url, cv_url, cv_label, sort_order)
values
('ux-ui', 'UX/UI Design', 'UX/UI Design', 'Product & Clinical UX', 'rose', 'Available for UX/UI & Product Design', 'Human-Centered Interfaces Built for High-Stakes Clarity.', 'I design calm, intuitive digital products and clinical interfaces grounded in real frontline workflows—eliminating cognitive friction for nurses, clinicians, and busy operational teams.', 'Designing friction-free clinical interfaces, patient journeys, and web product systems.', '["Audit clinic or SaaS user journeys to eliminate intake, booking, and onboarding friction.","Design responsive Figma wireframes, high-contrast clinical UIs, and reusable design systems.","Prototype and usability-test mobile-first workflows tailored for busy frontline teams."]'::jsonb, '["UX Research","Information Architecture","Wireframing & Prototyping","Design Systems","Figma","Responsive Web UI","Clinical Workflow Mapping","Accessibility (WCAG)","Usability Testing"]'::jsonb, 'https://calendly.com/ritjiishaku', '/cv/ritji-ishaku-ux-ui-design.pdf', 'Download UX/UI Design CV', 1),
('software-engineering', 'Software Development & Engineering', 'Software Engineering', 'Full-Stack & Web Systems', 'indigo', 'Available for Software & MVP Builds', 'Reliable Web Software & Lean MVPs Engineered to Ship.', 'I build fast, maintainable web applications and MVPs using modern TypeScript, Astro, Python, and agentic engineering workflows—translating operational bottlenecks into clean production software.', 'Building fast, maintainable web applications, internal tools, and lean health-tech MVPs.', '["Build fast, SEO-ready web applications and conversion landing pages using Astro, TypeScript, and Tailwind.","Ship functional health-tech or B2B MVPs rapidly with Python, Streamlit, REST APIs, and modern tooling.","Connect web frontends cleanly with forms, booking flows, CRMs, and webhook-driven backends."]'::jsonb, '["TypeScript","Astro","JavaScript (ES6+)","HTML5 & CSS3","Tailwind CSS","Python","REST APIs","Streamlit & Gradio","Git & GitHub","Vercel Deployment","Agentic Coding"]'::jsonb, 'https://calendly.com/ritjiishaku', '/cv/ritji-ishaku-software-engineering.pdf', 'Download Software Engineering CV', 2),
('product-engineering', 'Product Engineering & Rapid MVPs', 'Product Engineering', 'Design, Build & Automate', 'violet', 'Available for Startup MVP Builds', 'From idea to a working MVP in weeks, not months.', 'Software engineer who designs in Figma and builds AI-powered automations—so startups ship production-ready products without juggling three hires.', 'Design in Figma, build the full-stack product, and wire in AI automations—ship a production-ready MVP fast.', '["Product Design (Figma): Dev-ready UI, user flows, and clickable prototypes grounded in real user goals—so the build starts with clarity, not guesswork.","Full-Stack MVP Build: Tested, deployed, maintainable web software (auth, data, APIs) delivered through an AI-assisted build workflow for speed without fragile shortcuts.","AI Automation & Workflows: Reliable agents, RAG assistants, and ops automations (WhatsApp, CRM, internal tools) built into the product from day one."]'::jsonb, '["Figma","Product Design & Prototyping","TypeScript","Astro / Next.js","Python","APIs & Webhooks","Supabase / Postgres","OpenAI API","LangChain / LangGraph","n8n & Workflow Automation","RAG (ChromaDB / FAISS)","WhatsApp / Telegram Bots"]'::jsonb, 'https://calendly.com/ritjiishaku', 'https://ritjiishaku.vercel.app/cv/ritji-ishaku-ai-automation-cv.pdf', 'Download CV', 3),
('data-engineering', 'Data Engineering', 'Data Engineering', 'Pipelines & Clinical Analytics', 'emerald', 'Available for Data Pipeline & Analytics Work', 'Structured Pipelines Turning Operational Noise into Insight.', 'I build clean data ingestion pipelines, structured schemas, and operational reporting workflows so healthcare and service teams can track utilization, bottlenecks, and outcomes reliably.', 'Structuring ingestion pipelines, relational schemas, and operational reporting for decision-making.', '["Build ETL/ELT pipelines for healthcare and service businesses, syncing APIs, forms, Airtable, and spreadsheets.","Build document chunking, metadata extraction, and vector indexing workflows for AI/RAG readiness.","Create operational reports for bookings, sales, utilization, no-shows, and service quality."]'::jsonb, '["Python","SQL","ETL / ELT Pipelines","Data Modeling","Vector Indexing (ChromaDB / FAISS)","API Data Ingestion","Airtable & Google Sheets Sync","Data Quality & Validation","Operational Dashboards"]'::jsonb, 'https://calendly.com/ritjiishaku', '/cv/ritji-ishaku-data-engineering.pdf', 'Download Data Engineering CV', 4)
on conflict (slug) do nothing;

-- Refresh PostgREST so newly added columns are available to the CMS immediately.
NOTIFY pgrst, 'reload schema';

-- Migration: rename legacy AI Automation track to the unified Product Engineering / MVP offer.
-- Safe when run multiple times and when both legacy/new slugs exist.
update public.tracks
set title = 'Product Engineering & Rapid MVPs',
    short_title = 'Product Engineering',
    tagline = 'Design, Build & Automate',
    availability_badge = 'Available for Startup MVP Builds',
    hero_headline = 'From idea to a working MVP in weeks, not months.',
    positioning_summary = 'Software engineer who designs in Figma and builds AI-powered automations—so startups ship production-ready products without juggling three hires.',
    home_description = 'Design in Figma, build the full-stack product, and wire in AI automations—ship a production-ready MVP fast.',
    services = '["Product Design (Figma): Dev-ready UI, user flows, and clickable prototypes grounded in real user goals—so the build starts with clarity, not guesswork.","Full-Stack MVP Build: Tested, deployed, maintainable web software (auth, data, APIs) delivered through an AI-assisted build workflow for speed without fragile shortcuts.","AI Automation & Workflows: Reliable agents, RAG assistants, and ops automations (WhatsApp, CRM, internal tools) built into the product from day one."]'::jsonb,
    skills = '["Figma","Product Design & Prototyping","TypeScript","Astro / Next.js","Python","APIs & Webhooks","Supabase / Postgres","OpenAI API","LangChain / LangGraph","n8n & Workflow Automation","RAG (ChromaDB / FAISS)","WhatsApp / Telegram Bots"]'::jsonb,
    cv_label = 'Download CV',
    updated_at = now()
where slug = 'product-engineering';

-- If legacy row exists but product-engineering does not, rename it.
update public.tracks
set slug = 'product-engineering'
where slug = 'ai-automation'
  and not exists (select 1 from public.tracks where slug = 'product-engineering');

-- If both rows exist, move projects to product-engineering, remove conflicting legacy duplicates, then delete legacy track.
delete from public.projects p
where p.track_slug = 'ai-automation'
  and exists (
    select 1 from public.projects existing
    where existing.track_slug = 'product-engineering' and existing.slug = p.slug
  );

update public.projects
set track_slug = 'product-engineering', updated_at = now()
where track_slug = 'ai-automation';

delete from public.tracks
where slug = 'ai-automation';

-- Ensure the canonical product-engineering row has the new copy (covers rename-only case).
update public.tracks
set title = 'Product Engineering & Rapid MVPs',
    short_title = 'Product Engineering',
    tagline = 'Design, Build & Automate',
    availability_badge = 'Available for Startup MVP Builds',
    hero_headline = 'From idea to a working MVP in weeks, not months.',
    positioning_summary = 'Software engineer who designs in Figma and builds AI-powered automations—so startups ship production-ready products without juggling three hires.',
    home_description = 'Design in Figma, build the full-stack product, and wire in AI automations—ship a production-ready MVP fast.',
    services = '["Product Design (Figma): Dev-ready UI, user flows, and clickable prototypes grounded in real user goals—so the build starts with clarity, not guesswork.","Full-Stack MVP Build: Tested, deployed, maintainable web software (auth, data, APIs) delivered through an AI-assisted build workflow for speed without fragile shortcuts.","AI Automation & Workflows: Reliable agents, RAG assistants, and ops automations (WhatsApp, CRM, internal tools) built into the product from day one."]'::jsonb,
    skills = '["Figma","Product Design & Prototyping","TypeScript","Astro / Next.js","Python","APIs & Webhooks","Supabase / Postgres","OpenAI API","LangChain / LangGraph","n8n & Workflow Automation","RAG (ChromaDB / FAISS)","WhatsApp / Telegram Bots"]'::jsonb,
    cv_label = 'Download CV',
    updated_at = now()
where slug = 'product-engineering';

update public.clinical_profile
set beyond_clinical_intro = 'I help startups go from idea to a working MVP in weeks—designing in Figma, building the full-stack product, and wiring in AI automations, so you can launch without juggling three hires.',
    updated_at = now()
where beyond_clinical_intro is distinct from 'I help startups go from idea to a working MVP in weeks—designing in Figma, building the full-stack product, and wiring in AI automations, so you can launch without juggling three hires.';

update public.tracks
set services = '["Build ETL/ELT pipelines for healthcare and service businesses, syncing APIs, forms, Airtable, and spreadsheets.","Build document chunking, metadata extraction, and vector indexing workflows for AI/RAG readiness.","Create operational reports for bookings, sales, utilization, no-shows, and service quality."]'::jsonb
where slug = 'data-engineering'
  and services = '["Design automated ETL/ELT pipelines syncing APIs, forms, Airtable, and spreadsheets into clean tables.","Build document chunking, metadata extraction, and vector indexing workflows for AI/RAG readiness.","Model relational schemas and KPI views for clinic utilization, no-show tracking, and safety audits."]'::jsonb;

-- Project seeds (published)
insert into public.projects (track_slug, slug, title, summary, problem, solution, result, role, timeline, tags, cover_image_url, gallery_images, video_url, live_url, github_url, figma_url, testimonial, status, published, sort_order)
values
('ux-ui','clinic-intake-ux-system','Clinic Front-Desk & Patient Intake UX System','Mobile-first intake and triage interface designed for private clinics transitioning away from paper forms and ad-hoc WhatsApp threads.','Front-desk staff and nurses spent up to 20 minutes manually transcribing paper intake forms while juggling walk-in patients and WhatsApp inquiries.','Mapped the end-to-end ward and reception flow to design a three-step mobile intake flow and staff dashboard built around clear visual hierarchy and zero-training usability.','Structured clinical intake screens ready for WhatsApp and web deployment, reducing perceived onboarding friction for non-technical clinic staff.','Lead UX/UI Designer','4 Weeks','["Clinical UX","Mobile-First UI","User Flows","Design System"]'::jsonb,'/images/projects/ux-clinic-intake.svg','[]'::jsonb,null,null,null,null,null,null,true,1),
('ux-ui','unified-clinical-brand-system','Ritji Ishaku Unified Clinical & Technical Brand System','Editorial design system and multi-track information architecture unifying clinical credentials with four distinct technical disciplines.','Multidisciplinary practitioners often confuse recruiters and clients when clinical nursing credentials and software/AI portfolios compete on a single cluttered page.','Established a calm navy-and-off-white typographic system (Playfair Display + DM Sans) with subtle track-scoped accent tokens and progressive disclosure.','Delivered a cohesive, responsive, server-rendered architecture that positions clinical authority first while guiding technical visitors into focused case studies.','Product Designer & Frontend Architect','2 Weeks','["Design Tokens","Typography","Information Architecture","Tailwind CSS"]'::jsonb,'/images/projects/ux-brand-system.svg','[]'::jsonb,null,'https://www.ritjiishaku.com',null,null,null,null,true,2),
('ux-ui','perioperative-readiness-ui','Perioperative Checklist & Emergency Readiness UI','Tablet-friendly perioperative safety and remote clinic readiness checklist interface tailored for rapid pre-procedure verification.','Remote site clinics and busy surgical teams rely on dense paper checklists that are slow to audit under time pressure.','Designing a high-contrast, touch-friendly checklist prototype focused on airway readiness, medication verification, and rapid incident escalation.','Interactive Figma prototype and usability walkthrough currently in production.','Product & Clinical UX Designer','In Progress','["Healthcare UI","Prototyping","Airway Safety"]'::jsonb,'/images/projects/ux-perioperative-checklist.svg','[]'::jsonb,null,null,null,null,null,'coming-soon',true,3),
('software-engineering','multi-track-portfolio-architecture','Clinical & Multi-Track Portfolio + Custom CMS','Server-rendered Astro + TypeScript portfolio backed by Supabase (Auth, Postgres, Storage) with a custom /admin CMS for live copy, media, and PDF CV management.','Maintaining separate sites or hardcoded pages for clinical nursing and four technical tracks creates duplicated layouts and brittle updates.','Architected a typed data model with local defaults (src/data/portfolio.ts) and a Supabase CMS powering dynamic routes (/works/[slug]), modular Astro components, and Formspree/WhatsApp integrations.','Server-rendered pages with clean URLs, fast loads, and effortless addition of new projects and CV assets via the /admin CMS.','Full-Stack Web Engineer','2 Weeks','["Astro","TypeScript","Tailwind CSS","Supabase","Vercel SSR"]'::jsonb,'/images/projects/swe-portfolio-architecture.svg','[]'::jsonb,null,'https://www.ritjiishaku.com','https://github.com/ritjiishaku',null,null,null,true,1),
('software-engineering','health-business-mvp-builds','Health & Business MVP Rapid Builds','End-to-end functional web prototypes and Streamlit/Gradio applications built through agentic coding workflows for early-stage founders.','Clinics and founders frequently stall between an operational idea and a testable software product due to slow, over-engineered build cycles.','Combined lean product scoping, API integration, and rapid full-stack prototyping to move from problem brief to deployed web interfaces quickly.','Delivered four portfolio-ready production applications during intensive engineering certification and client sprints.','MVP Software Engineer','8 Weeks','["MVP Development","Python","Streamlit","API Integration"]'::jsonb,'/images/projects/swe-mvp-builds.svg','[]'::jsonb,null,null,null,null,null,null,true,2),
('software-engineering','clinic-scheduling-micro-app','Clinic Scheduling & Notification Micro-App','Lightweight patient appointment portal with automated confirmation hooks and clinician schedule views for outpatient practices.','Small outpatient practices need clean web scheduling without paying for bloated enterprise EHR suites.','Building a TypeScript web frontend backed by webhook-driven calendar sync and automated patient reminders.','Repository, architecture diagram, and live deployment walkthrough currently being finalized.','Full-Stack Developer','In Progress','["TypeScript","Web App","REST APIs"]'::jsonb,'/images/projects/swe-clinic-scheduling.svg','[]'::jsonb,null,null,null,null,null,'coming-soon',true,3),
('product-engineering','end-to-end-mvp-cms-platform','End-to-End Product MVP & Self-Hosted CMS','A launched web product built from Figma design system to full-stack Astro/Supabase application, with an automated CMS and contact workflow—design, build, and automation in one delivery.','A multidisciplinary practice needed one fast, credible web product serving both clinical visitors and startup founders, without hardcoded pages, manual PDF swaps, or juggling separate designers, engineers, and automation contractors.','Designed the typographic system, layouts, and user flows in Figma (Playfair Display + DM Sans, light-only tokens), built the server-rendered Astro + TypeScript app with Supabase Auth, Postgres, and Storage, and wired a session-protected /admin CMS with live content overrides, automated image/CV uploads, and WhatsApp/contact handoff.','Launched at ritjiishaku.com as a maintainable MVP where copy, case studies, blog posts, and CV PDFs are published through the CMS with no redeploy—proving the full Figma → full-stack build → automation → launch workflow.','Product Engineer','4 Weeks','["Figma","Product Design","Astro","TypeScript","Supabase","Workflow Automation","Vercel"]'::jsonb,'/images/projects/mvp-end-to-end.svg','[]'::jsonb,null,'https://www.ritjiishaku.com','https://github.com/ritjiishaku',null,null,null,true,0),
('product-engineering','whatsapp-clinic-receptionist-bot','24/7 AI WhatsApp Clinic Receptionist & Triage Bot','Automated WhatsApp Business assistant handling patient FAQs, appointment booking, and pre-visit reminders without overwhelming front-desk staff.','Private clinics lose patients and revenue daily when WhatsApp messages go unanswered after hours or appointments are forgotten without automated reminders.','Built a conversational workflow connecting WhatsApp Business API, structured LLM function calling, and calendar/CRM webhooks with clear escalation paths to human staff.','Continuous 24/7 response coverage for routine booking and clinic inquiries while keeping staff focused on in-person care.','AI Automation Engineer','3 Weeks','["WhatsApp API","n8n","OpenAI API","Healthcare Automation"]'::jsonb,'/images/projects/ai-whatsapp-bot.svg','[]'::jsonb,null,null,null,null,null,null,true,1),
('product-engineering','multi-agent-rag-assistant','Multi-Agent Knowledge & Operations Assistant (RAG)','Role-based multi-agent workflow paired with vector-indexed SOP documents for fast, grounded operational and clinical policy retrieval.','Teams waste time searching scattered PDFs, Google Docs, and chat logs for protocol answers and standard operating procedures.','Implemented document chunking and semantic indexing in ChromaDB/FAISS orchestrated via LangGraph/CrewAI role-based agents with strict context boundaries.','Delivered as a deployed capstone-grade AI system demonstrating grounded retrieval, memory management, and automated reporting.','AI Systems Architect','2 Weeks (Capstone)','["LangGraph","CrewAI","ChromaDB","RAG"]'::jsonb,'/images/projects/ai-multi-agent-rag.svg','[]'::jsonb,null,null,null,null,null,null,true,2),
('product-engineering','patient-intake-followup-engine','Automated Patient Intake & Follow-Up Engine','End-to-end n8n automation linking digital intake forms, Airtable/Google Sheets records, and timed post-visit follow-up sequences.','Manual follow-ups happen only when staff remember, leaving patients disconnected after their initial consultation.','Engineered branching n8n workflows with error handling, CRM/Airtable synchronization, and scheduled reminder triggers.','Eliminates repetitive manual data entry and creates consistent post-visit touchpoints across the patient lifecycle.','Workflow Automation Engineer','2 Weeks','["n8n","Airtable","Webhooks","Workflow Automation"]'::jsonb,'/images/projects/ai-intake-engine.svg','[]'::jsonb,null,null,null,null,null,null,true,3),
('data-engineering','clinical-intake-utilization-pipeline','Clinical Intake & Appointment Utilization Pipeline','Automated ingestion and normalization pipeline converting fragmented clinic booking logs and intake submissions into structured reporting tables.','Clinics operating on WhatsApp and paper records have zero visibility into no-show rates, peak demand hours, or service-line retention.','Designed an automated extraction and validation workflow normalizing intake timestamps, visit types, and follow-up statuses into a unified tabular store.','Gives clinic leads actionable visibility into service utilization and missed-appointment patterns without manual spreadsheet compilation.','Data Pipeline Engineer','3 Weeks','["ETL","Data Normalization","Python","Operational Analytics"]'::jsonb,'/images/projects/data-intake-pipeline.svg','[]'::jsonb,null,null,null,null,null,null,true,1),
('data-engineering','document-chunking-embedding-pipeline','Unstructured Document Chunking & Embedding Pipeline','Ingestion pipeline transforming clinical SOPs, operational manuals, and knowledge bases into clean, metadata-tagged vector embeddings.','Raw PDFs and multi-section guides degrade AI retrieval accuracy when split arbitrarily without metadata preservation.','Built a reproducible preprocessing pipeline handling text extraction, semantic chunk sizing, metadata tagging, and incremental indexing into ChromaDB and FAISS.','Improved retrieval precision and traceability across downstream RAG assistants.','Data & AI Infrastructure Engineer','2 Weeks','["Python","ChromaDB","FAISS","Data Preprocessing"]'::jsonb,'/images/projects/data-embedding-pipeline.svg','[]'::jsonb,null,null,null,null,null,null,true,2),
('data-engineering','perioperative-surveillance-schema','Perioperative & Site-Health Surveillance Schema','Normalized SQL/warehouse data model tracking clinical readiness metrics, occupational incidents, and perioperative safety indicators.','Field medical teams and clinical departments often track compliance and readiness metrics across disconnected spreadsheets.','Modeling a normalized relational schema with automated validation checks and KPI views for readiness audits.','Schema ERD, SQL models, and benchmark documentation currently in progress.','Data Modeler','In Progress','["SQL","Data Modeling","Healthcare Data"]'::jsonb,'/images/projects/data-surveillance-schema.svg','[]'::jsonb,null,null,null,null,null,'coming-soon',true,3)
on conflict (track_slug, slug) do nothing;

-- Remove case studies that are no longer real/published in the portfolio.
delete from public.projects
where track_slug = 'product-engineering'
  and slug not in (
    'end-to-end-mvp-cms-platform',
    'lafiyanku-ai-discharge-documentation'
  );

-- Portfolio policy: only the unified Product Engineering / MVP track remains as a technical track.
-- This cleanup makes rerunning this seed file irreversible for other tracks/projects.
delete from public.projects
where track_slug <> 'product-engineering';

delete from public.tracks
where slug <> 'product-engineering';

-- Clear placeholder demo/walkthrough/repo links until real proof links are available.
update public.projects
set video_url = null
where video_url like '%sample-walkthrough-id%';

update public.projects
set live_url = null
where live_url like '%demo.ritjiishaku.com%';

update public.projects
set github_url = null
where github_url like '%ai-automation-workflows%';

update public.projects
set title = 'Clinical & Multi-Track Portfolio + Custom CMS',
    summary = 'Server-rendered Astro + TypeScript portfolio backed by Supabase (Auth, Postgres, Storage) with a custom /admin CMS for live copy, media, and PDF CV management.',
    tags = '["Astro","TypeScript","Tailwind CSS","Supabase","Vercel SSR"]'::jsonb
where track_slug = 'software-engineering'
  and slug = 'multi-track-portfolio-architecture'
  and title = 'Clinical & Multi-Track Portfolio Architecture'
  and summary = 'Server-rendered, data-driven Astro + TypeScript portfolio backed by Supabase, with dynamic routes, lean client-side JavaScript, and strict accessibility.'
  and tags = '["Astro","TypeScript","Tailwind CSS","Supabase CMS"]'::jsonb;

insert into public.posts (slug, title, excerpt, body_markdown, category, published, published_at, seo_title, seo_description)
values
('what-makes-a-clinical-ai-assistant-safe', 'What Makes a Clinical AI Assistant Safe to Deploy', 'A practical checklist for healthcare teams: grounded answers, human escalation, audit trails, and the failure modes to design for before go-live.', '## Safety starts before the model

Most clinical AI failures are not "bad model" failures. They are system-design failures: the assistant was allowed to answer outside its knowledge, had no escalation path, and left no audit trail.

## The baseline checklist

### 1. Ground answers in approved sources
Use retrieval over approved SOPs, service catalogs, and internal documents. If the source is missing, the assistant should say so and route to a human.

### 2. Design human-in-the-loop escalation
Define hard triggers: urgent symptoms, medication questions, uncertain intent, low retrieval confidence, or user frustration. Escalation should hand over context, not just a chat transcript.

### 3. Keep an audit trail
Log the question, retrieved sources, model response, and handoff outcome. Minimal retention is enough for operations and incident review without storing unnecessary sensitive data.

### 4. Test failure modes, not just demos
Before go-live, test prompt injection, empty retrieval, ambiguous questions, and out-of-scope requests. A safe assistant fails clearly.

## The takeaway
A useful clinical assistant is bounded. It answers what it can prove, escalates what it cannot, and leaves evidence behind.', 'ai-automation', true, '2026-03-01T00:00:00Z', 'What Makes a Clinical AI Assistant Safe to Deploy | Ritji Ishaku', 'A practical checklist for deploying clinical AI assistants safely: grounded retrieval, human escalation, audit trails, and common failure modes.'),
('whatsapp-booking-workflows-that-dont-drop-leads', 'WhatsApp Booking Workflows That Don''t Drop Leads', 'How to structure WhatsApp intake, qualification, and booking handoff so fast replies don''t turn into missed appointments or messy CRM data.', '## Speed is not the same as completion

WhatsApp makes first response fast. But many teams still lose leads after the first message because the workflow has no structure.

## A reliable workflow

### Capture the minimum intake
Start with name, service needed, preferred time, and a contact fallback. Keep the first step short so users finish it.

### Qualify before booking
Use simple rules to route requests: new patient, returning patient, urgent issue, or non-clinical inquiry. Urgent cases should bypass automation and reach a human.

### Confirm the handoff
When a booking is created, send a clear confirmation and write the same data to the CRM or booking sheet. One source of truth prevents double-booking.

### Close the loop
Reminders, reschedule links, and no-response follow-ups should be automated, but every message needs an opt-out and a human contact path.

## The takeaway
Good WhatsApp automation feels quick to the user and orderly to the team. The real win is fewer dropped leads, not just faster replies.', 'ai-automation', true, '2026-02-15T00:00:00Z', 'WhatsApp Booking Workflows That Don''t Drop Leads | Ritji Ishaku', 'A practical guide to WhatsApp booking workflows: intake, qualification, booking handoff, reminders, and CRM sync without dropping leads.')
on conflict (slug) do nothing;