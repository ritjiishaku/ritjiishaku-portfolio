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
  featured_milestone jsonb not null default '{}'::jsonb,
  timeline_heading text,
  timeline_subtext text,
  timeline jsonb not null default '[]'::jsonb,
  beyond_clinical_intro text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.clinical_profile add column if not exists headshot_url text;
alter table public.clinical_profile add column if not exists testimonial jsonb;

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
  testimonial jsonb,
  status text,
  published boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (track_slug, slug)
);

create index if not exists projects_track_slug_idx on public.projects(track_slug);
create index if not exists projects_published_idx on public.projects(published);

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

-- =========================
-- RLS
-- =========================
alter table public.site_settings enable row level security;
alter table public.clinical_profile enable row level security;
alter table public.tracks enable row level security;
alter table public.projects enable row level security;

-- Public read (published/visible content)
drop policy if exists "Public read site_settings" on public.site_settings;
create policy "Public read site_settings" on public.site_settings for select using (true);
drop policy if exists "Public read clinical_profile" on public.clinical_profile;
create policy "Public read clinical_profile" on public.clinical_profile for select using (true);
drop policy if exists "Public read tracks" on public.tracks;
create policy "Public read tracks" on public.tracks for select using (true);
drop policy if exists "Public read published projects" on public.projects;
create policy "Public read published projects" on public.projects for select using (published = true);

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

-- =========================
-- STORAGE BUCKETS
-- =========================
-- Create buckets in Supabase Dashboard > Storage, or via SQL:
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
  cv_url, cv_label, meta_title, meta_description, verification_bullets, snapshot_cards, featured_milestone,
  timeline_heading, timeline_subtext, timeline, beyond_clinical_intro
)
select
  'RN, RNA · Registered Nurse Anaesthetist',
  'Ritji Ishaku, RN, RNA · Registered Nurse Anaesthetist',
  'RN, RNA · Registered Nurse Anaesthetist',
  'Clinical precision in care.',
  'Structured systems beyond the bedside.',
  'Registered Nurse Anaesthetist with 7+ years of clinical experience across perioperative care and emergency response, building intelligent systems for healthcare and business.',
  'Available for Clinical Roles',
  '/cv/ritji-ishaku-clinical-cv.pdf',
  'Download Clinical CV',
  'Ritji Ishaku, RN, RNA · Registered Nurse Anaesthetist',
  'Registered Nurse Anaesthetist with 7+ years of clinical experience across perioperative care and emergency response, building intelligent systems for healthcare and business.',
  '["Registered Nurse Anaesthetist (RN, RNA) · Active Practising Licence","7+ Years Frontline Clinical & Emergency Response Experience","Open to Hospital, Surgical & Academic Roles"]'::jsonb,
  '[{"value":"7+ Years","label":"Perioperative & emergency care"},{"value":"RN, RNA","label":"Registered Nurse Anaesthetist"},{"value":"Core Scope","label":"Anaesthesia, airway & resuscitation"},{"value":"Versatile Roles","label":"Hospitals, surgery & academia"}]'::jsonb,
  '{"eyebrow":"Featured Clinical Milestone","title":"Offshore & Maritime Ebola Virus Disease Preparedness Briefing","description":"Represented Tununak Oil and Gas Field and STOIL Management in delivering an operational EVD preparedness briefing to regulators including the Federal Ministry of Health, Port Health Services, WHO, and the Bayelsa State Ministry of Health.","stakeholders":["Federal Ministry of Health","Port Health Services","World Health Organization (WHO)","Bayelsa State Ministry of Health"]}'::jsonb,
  'Clinical Practice & Systems.',
  'Clinical anaesthesia, emergency response, and healthcare systems.',
  '[{"phase":"Current","title":"Registered Nurse Anaesthetist (RN, RNA)","description":"Perioperative anaesthesia, airway management, pain control, and emergency resuscitation.","status":"current"},{"phase":"Qualification · Completed","title":"Post-Basic Nurse Anaesthesia Residency","description":"18-month specialty residency in anaesthesia, airway management, and resuscitation.","status":"current"},{"phase":"Experience","title":"Site Medic — Industrial, Construction & Oil & Gas Operations","description":"7+ years providing urgent and occupational care across industrial, construction, and oil & gas settings.","highlights":["Sterling Oil (2025–present): Emergency response and medevac coordination.","OCCPL Clinic (2021–2025): Trauma care and occupational health.","Famous Hospital & Magani Clinic (2019–2021): Acute and ward nursing."],"status":"current"},{"phase":"Postgraduate","title":"BNSc / MSc Health Informatics & PhD","description":"Applying health informatics and AI to perioperative and critical care.","status":"future"}]'::jsonb,
  'Alongside clinical practice, I apply design and engineering to practical healthcare and operational challenges.'
where not exists (select 1 from public.clinical_profile);

insert into public.tracks (slug, title, short_title, tagline, accent_color, availability_badge, hero_headline, positioning_summary, home_description, services, skills, calendly_url, cv_url, cv_label, sort_order)
values
('ux-ui', 'UX/UI Design', 'UX/UI Design', 'Product & Clinical UX', 'rose', 'Available for UX/UI & Product Design', 'Human-Centered Interfaces Built for High-Stakes Clarity.', 'I design calm, intuitive digital products and clinical interfaces grounded in real frontline workflows—eliminating cognitive friction for nurses, clinicians, and busy operational teams.', 'Designing friction-free clinical interfaces, patient journeys, and web product systems.', '["Audit clinic or SaaS user journeys to eliminate intake, booking, and onboarding friction.","Design responsive Figma wireframes, high-contrast clinical UIs, and reusable design systems.","Prototype and usability-test mobile-first workflows tailored for busy frontline teams."]'::jsonb, '["UX Research","Information Architecture","Wireframing & Prototyping","Design Systems","Figma","Responsive Web UI","Clinical Workflow Mapping","Accessibility (WCAG)","Usability Testing"]'::jsonb, 'https://calendly.com/ritjiishaku', '/cv/ritji-ishaku-ux-ui-design.pdf', 'Download UX/UI Design CV', 1),
('software-engineering', 'Software Development & Engineering', 'Software Engineering', 'Full-Stack & Web Systems', 'indigo', 'Available for Software & MVP Builds', 'Reliable Web Software & Lean MVPs Engineered to Ship.', 'I build fast, maintainable web applications and MVPs using modern TypeScript, Astro, Python, and agentic engineering workflows—translating operational bottlenecks into clean production software.', 'Building fast, maintainable web applications, internal tools, and lean health-tech MVPs.', '["Build fast, SEO-ready web applications and conversion landing pages using Astro, TypeScript, and Tailwind.","Ship functional health-tech or B2B MVPs rapidly with Python, Streamlit, REST APIs, and modern tooling.","Connect web frontends cleanly with forms, booking flows, CRMs, and webhook-driven backends."]'::jsonb, '["TypeScript","Astro","JavaScript (ES6+)","HTML5 & CSS3","Tailwind CSS","Python","REST APIs","Streamlit & Gradio","Git & GitHub","Vercel Deployment","Agentic Coding"]'::jsonb, 'https://calendly.com/ritjiishaku', '/cv/ritji-ishaku-software-engineering.pdf', 'Download Software Engineering CV', 2),
('ai-automation', 'AI Automation', 'AI Automation', 'LLMs, Agents & Workflows', 'violet', 'Available for AI Agent & Workflow Builds', 'Intelligent Agents & Workflow Automations for Real Operations.', 'Certified AI Automation Engineer building production LLM apps, RAG knowledge assistants, and multi-step n8n/WhatsApp workflows—grounded in firsthand clinical experience.', 'Engineering LLM assistants, WhatsApp clinic bots, RAG systems, and n8n workflow automations.', '["Deploy WhatsApp and Telegram assistants for patient or customer FAQs, sales leads, booking, and service inquiries.","Build grounded RAG assistants over clinical protocols, service catalogs, manuals, and internal documentation.","Automate intake, follow-ups, lead capture, and CRM syncing using n8n, LangGraph, and CrewAI."]'::jsonb, '["OpenAI API","n8n","LangChain","LangGraph","CrewAI","Flowise","RAG & ChromaDB","FAISS","WhatsApp Business API","Telegram Bot API","Make & Zapier","Prompt Engineering"]'::jsonb, 'https://calendly.com/ritjiishaku', '/cv/ritji-ishaku-ai-automation.pdf', 'Download AI Automation CV', 3),
('data-engineering', 'Data Engineering', 'Data Engineering', 'Pipelines & Clinical Analytics', 'emerald', 'Available for Data Pipeline & Analytics Work', 'Structured Pipelines Turning Operational Noise into Insight.', 'I build clean data ingestion pipelines, structured schemas, and operational reporting workflows so healthcare and service teams can track utilization, bottlenecks, and outcomes reliably.', 'Structuring ingestion pipelines, relational schemas, and operational reporting for decision-making.', '["Build ETL/ELT pipelines for healthcare and service businesses, syncing APIs, forms, Airtable, and spreadsheets.","Build document chunking, metadata extraction, and vector indexing workflows for AI/RAG readiness.","Create operational reports for bookings, sales, utilization, no-shows, and service quality."]'::jsonb, '["Python","SQL","ETL / ELT Pipelines","Data Modeling","Vector Indexing (ChromaDB / FAISS)","API Data Ingestion","Airtable & Google Sheets Sync","Data Quality & Validation","Operational Dashboards"]'::jsonb, 'https://calendly.com/ritjiishaku', '/cv/ritji-ishaku-data-engineering.pdf', 'Download Data Engineering CV', 4)
on conflict (slug) do nothing;

update public.tracks
set services = '["Deploy WhatsApp and Telegram assistants for patient or customer FAQs, sales leads, booking, and service inquiries.","Build grounded RAG assistants over clinical protocols, service catalogs, manuals, and internal documentation.","Automate intake, follow-ups, lead capture, and CRM syncing using n8n, LangGraph, and CrewAI."]'::jsonb
where slug = 'ai-automation'
  and services = '["Deploy 24/7 AI WhatsApp and Telegram bots for patient triage, FAQ handling, and appointment booking.","Build grounded RAG knowledge assistants over clinic SOPs, manuals, and internal documentation.","Automate intake, follow-up reminders, and CRM/Airtable syncing using n8n, LangGraph, and CrewAI."]'::jsonb;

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
('ai-automation','whatsapp-clinic-receptionist-bot','24/7 AI WhatsApp Clinic Receptionist & Triage Bot','Automated WhatsApp Business assistant handling patient FAQs, appointment booking, and pre-visit reminders without overwhelming front-desk staff.','Private clinics lose patients and revenue daily when WhatsApp messages go unanswered after hours or appointments are forgotten without automated reminders.','Built a conversational workflow connecting WhatsApp Business API, structured LLM function calling, and calendar/CRM webhooks with clear escalation paths to human staff.','Continuous 24/7 response coverage for routine booking and clinic inquiries while keeping staff focused on in-person care.','AI Automation Engineer','3 Weeks','["WhatsApp API","n8n","OpenAI API","Healthcare Automation"]'::jsonb,'/images/projects/ai-whatsapp-bot.svg','[]'::jsonb,null,null,null,null,null,null,true,1),
('ai-automation','multi-agent-rag-assistant','Multi-Agent Knowledge & Operations Assistant (RAG)','Role-based multi-agent workflow paired with vector-indexed SOP documents for fast, grounded operational and clinical policy retrieval.','Teams waste time searching scattered PDFs, Google Docs, and chat logs for protocol answers and standard operating procedures.','Implemented document chunking and semantic indexing in ChromaDB/FAISS orchestrated via LangGraph/CrewAI role-based agents with strict context boundaries.','Delivered as a deployed capstone-grade AI system demonstrating grounded retrieval, memory management, and automated reporting.','AI Systems Architect','2 Weeks (Capstone)','["LangGraph","CrewAI","ChromaDB","RAG"]'::jsonb,'/images/projects/ai-multi-agent-rag.svg','[]'::jsonb,null,null,null,null,null,null,true,2),
('ai-automation','patient-intake-followup-engine','Automated Patient Intake & Follow-Up Engine','End-to-end n8n automation linking digital intake forms, Airtable/Google Sheets records, and timed post-visit follow-up sequences.','Manual follow-ups happen only when staff remember, leaving patients disconnected after their initial consultation.','Engineered branching n8n workflows with error handling, CRM/Airtable synchronization, and scheduled reminder triggers.','Eliminates repetitive manual data entry and creates consistent post-visit touchpoints across the patient lifecycle.','Workflow Automation Engineer','2 Weeks','["n8n","Airtable","Webhooks","Workflow Automation"]'::jsonb,'/images/projects/ai-intake-engine.svg','[]'::jsonb,null,null,null,null,null,null,true,3),
('data-engineering','clinical-intake-utilization-pipeline','Clinical Intake & Appointment Utilization Pipeline','Automated ingestion and normalization pipeline converting fragmented clinic booking logs and intake submissions into structured reporting tables.','Clinics operating on WhatsApp and paper records have zero visibility into no-show rates, peak demand hours, or service-line retention.','Designed an automated extraction and validation workflow normalizing intake timestamps, visit types, and follow-up statuses into a unified tabular store.','Gives clinic leads actionable visibility into service utilization and missed-appointment patterns without manual spreadsheet compilation.','Data Pipeline Engineer','3 Weeks','["ETL","Data Normalization","Python","Operational Analytics"]'::jsonb,'/images/projects/data-intake-pipeline.svg','[]'::jsonb,null,null,null,null,null,null,true,1),
('data-engineering','document-chunking-embedding-pipeline','Unstructured Document Chunking & Embedding Pipeline','Ingestion pipeline transforming clinical SOPs, operational manuals, and knowledge bases into clean, metadata-tagged vector embeddings.','Raw PDFs and multi-section guides degrade AI retrieval accuracy when split arbitrarily without metadata preservation.','Built a reproducible preprocessing pipeline handling text extraction, semantic chunk sizing, metadata tagging, and incremental indexing into ChromaDB and FAISS.','Improved retrieval precision and traceability across downstream RAG assistants.','Data & AI Infrastructure Engineer','2 Weeks','["Python","ChromaDB","FAISS","Data Preprocessing"]'::jsonb,'/images/projects/data-embedding-pipeline.svg','[]'::jsonb,null,null,null,null,null,null,true,2),
('data-engineering','perioperative-surveillance-schema','Perioperative & Site-Health Surveillance Schema','Normalized SQL/warehouse data model tracking clinical readiness metrics, occupational incidents, and perioperative safety indicators.','Field medical teams and clinical departments often track compliance and readiness metrics across disconnected spreadsheets.','Modeling a normalized relational schema with automated validation checks and KPI views for readiness audits.','Schema ERD, SQL models, and benchmark documentation currently in progress.','Data Modeler','In Progress','["SQL","Data Modeling","Healthcare Data"]'::jsonb,'/images/projects/data-surveillance-schema.svg','[]'::jsonb,null,null,null,null,null,'coming-soon',true,3)
on conflict (track_slug, slug) do nothing;

update public.projects
set title = 'Clinical & Multi-Track Portfolio + Custom CMS',
    summary = 'Server-rendered Astro + TypeScript portfolio backed by Supabase (Auth, Postgres, Storage) with a custom /admin CMS for live copy, media, and PDF CV management.',
    tags = '["Astro","TypeScript","Tailwind CSS","Supabase","Vercel SSR"]'::jsonb
where track_slug = 'software-engineering'
  and slug = 'multi-track-portfolio-architecture'
  and title = 'Clinical & Multi-Track Portfolio Architecture'
  and summary = 'Server-rendered, data-driven Astro + TypeScript portfolio backed by Supabase, with dynamic routes, lean client-side JavaScript, and strict accessibility.'
  and tags = '["Astro","TypeScript","Tailwind CSS","Supabase CMS"]'::jsonb;
