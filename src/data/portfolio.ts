export type TrackSlug =
  | 'ux-ui'
  | 'software-engineering'
  | 'product-engineering'
  | 'data-engineering';

export type AccentColor = 'teal' | 'rose' | 'indigo' | 'violet' | 'emerald';

export interface AccentTheme {
  key: AccentColor;
  badgeLight: string;
  badgeDark: string;
  iconBox: string;
  hoverBorder: string;
  hoverShadow: string;
  accentText: string;
  dot: string;
  pill: string;
  topAccent: string;
  leftAccent: string;
  buttonBg: string;
  ring: string;
}

export interface ClinicalSnapshotItem {
  value: string;
  label: string;
}

export interface ClinicalScopeItem {
  title: string;
  description: string;
}

export interface ClinicalEducationItem {
  title: string;
  institution: string;
  detail?: string;
}

export interface ClinicalExperienceItem {
  role: string;
  organization: string;
  organizationUrl?: string;
  organizationNote?: string;
  period: string;
  summary?: string;
  highlights?: string[];
}

export interface ClinicalMilestoneData {
  eyebrow: string;
  title: string;
  description: string;
  stakeholders: string[];
}

export interface TimelineItem {
  phase: string;
  title: string;
  description: string;
  status: 'current' | 'upcoming' | 'future';
  highlights?: string[];
}

export interface ClinicalProfile {
  brandSubtitle: string;
  roleLabel: string;
  availabilityBadge: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  subheadline: string;
  verificationBullets: string[];
  cvPath: string;
  cvLabel: string;
  headshotUrl: string;
  testimonial?: ProjectTestimonial;
  snapshot: ClinicalSnapshotItem[];
  scope?: ClinicalScopeItem[];
  education?: ClinicalEducationItem[];
  experience?: ClinicalExperienceItem[];
  milestone: ClinicalMilestoneData;
  timelineHeading: string;
  timelineSubtext: string;
  timeline: TimelineItem[];
  beyondClinicalIntro: string;
  customFields?: FlexibleField[];
  customSections?: FlexibleSection[];
}

export interface FlexibleField {
  name: string;
  value: string;
}

export interface FlexibleSection {
  title: string;
  body: string;
}

export interface ProjectTestimonial {
  quote: string;
  author?: string;
  role?: string;
}

export const PROJECT_CATEGORIES = ['Full-stack', 'Front-end', 'Back-end', 'AI Automation'] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface Project {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  solution: string;
  result: string;
  role?: string;
  timeline?: string;
  /** Primary category (e.g. Full-stack, Front-end, Back-end, AI Automation). */
  category?: string;
  tags: string[];
  coverImage: string;
  galleryImages?: string[];
  videoUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  figmaUrl?: string;
  externalCaseStudyUrl?: string;
  testimonial?: ProjectTestimonial;
  status?: 'coming-soon';
  published?: boolean;
  customFields?: FlexibleField[];
  customSections?: FlexibleSection[];
}

export interface TrackCertification {
  title: string;
  subtitle: string;
  details: string;
}

export interface TechnicalTrack {
  slug: TrackSlug;
  title: string;
  shortTitle: string;
  tagline: string;
  accentColor: AccentColor;
  availabilityBadge: string;
  heroHeadline: string;
  positioningSummary: string;
  homeDescription: string;
  services: string[];
  certification?: TrackCertification;
  cvPath: string;
  cvLabel: string;
  skills: string[];
  projects: Project[];
  customFields?: FlexibleField[];
  customSections?: FlexibleSection[];
}

export const SITE_CONFIG = {
  name: 'Ritji Ishaku',
  email: 'ritjiishaku@gmail.com',
  phone: '+2349064957884',
  linkedin: 'https://www.linkedin.com/in/ritjiishaku',
  github: 'https://github.com/ritjiishaku',
  whatsappUrl: 'https://wa.me/2349064957884',
  whatsappDisplay: '+234 906 495 7884',
  whatsappMessageUrl:
    'https://wa.me/2349064957884?text=Hi%20Ritji%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.',
  siteUrl: 'https://www.ritjiishaku.com',
  website: 'https://www.ritjiishaku.com',
} as const;

export type SiteConfig = typeof SITE_CONFIG;

export const ACCENT_THEMES: Record<AccentColor, AccentTheme> = {
  teal: {
    key: 'teal',
    badgeLight: 'bg-teal-50 text-teal-700 border-teal-200',
    badgeDark: 'bg-teal-500/15 text-teal-300 border-teal-400/30',
    iconBox: 'bg-teal-50 text-teal-600 border-teal-100',
    hoverBorder: 'hover:border-teal-500/60',
    hoverShadow: 'hover:shadow-teal-950/5',
    accentText: 'text-teal-600',
    dot: 'bg-teal-500',
    pill: 'bg-teal-50/80 text-teal-700 border-teal-200/80',
    topAccent: 'border-t-teal-500',
    leftAccent: 'border-l-teal-500',
    buttonBg: 'bg-teal-600 hover:bg-teal-700 text-white',
    ring: 'focus-visible:ring-teal-500/40',
  },
  rose: {
    key: 'rose',
    badgeLight: 'bg-rose-50 text-rose-700 border-rose-200',
    badgeDark: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
    iconBox: 'bg-rose-50 text-rose-600 border-rose-100',
    hoverBorder: 'hover:border-rose-500/60',
    hoverShadow: 'hover:shadow-rose-950/5',
    accentText: 'text-rose-600',
    dot: 'bg-rose-500',
    pill: 'bg-rose-50/80 text-rose-700 border-rose-200/80',
    topAccent: 'border-t-rose-500',
    leftAccent: 'border-l-rose-500',
    buttonBg: 'bg-rose-600 hover:bg-rose-700 text-white',
    ring: 'focus-visible:ring-rose-500/40',
  },
  indigo: {
    key: 'indigo',
    badgeLight: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    badgeDark: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30',
    iconBox: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    hoverBorder: 'hover:border-indigo-500/60',
    hoverShadow: 'hover:shadow-indigo-950/5',
    accentText: 'text-indigo-600',
    dot: 'bg-indigo-500',
    pill: 'bg-indigo-50/80 text-indigo-700 border-indigo-200/80',
    topAccent: 'border-t-indigo-500',
    leftAccent: 'border-l-indigo-500',
    buttonBg: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    ring: 'focus-visible:ring-indigo-500/40',
  },
  violet: {
    key: 'violet',
    badgeLight: 'bg-violet-50 text-violet-700 border-violet-200',
    badgeDark: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
    iconBox: 'bg-violet-50 text-violet-600 border-violet-100',
    hoverBorder: 'hover:border-violet-500/60',
    hoverShadow: 'hover:shadow-violet-950/5',
    accentText: 'text-violet-600',
    dot: 'bg-violet-500',
    pill: 'bg-violet-50/80 text-violet-700 border-violet-200/80',
    topAccent: 'border-t-violet-500',
    leftAccent: 'border-l-violet-500',
    buttonBg: 'bg-violet-600 hover:bg-violet-700 text-white',
    ring: 'focus-visible:ring-violet-500/40',
  },
  emerald: {
    key: 'emerald',
    badgeLight: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    badgeDark: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
    iconBox: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    hoverBorder: 'hover:border-emerald-500/60',
    hoverShadow: 'hover:shadow-emerald-950/5',
    accentText: 'text-emerald-600',
    dot: 'bg-emerald-500',
    pill: 'bg-emerald-50/80 text-emerald-700 border-emerald-200/80',
    topAccent: 'border-t-emerald-500',
    leftAccent: 'border-l-emerald-500',
    buttonBg: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    ring: 'focus-visible:ring-emerald-500/40',
  },
};

export const CLINICAL_SCOPE: ClinicalScopeItem[] = [
  {
    title: 'Perioperative & Anaesthesia',
    description:
      'Pre-operative assessment, airway readiness, intraoperative monitoring, and post-anaesthesia recovery support.',
  },
  {
    title: 'Emergency & Resuscitation',
    description:
      'Acute trauma stabilization, BLS/ALS protocols, emergency triage, and air/sea medevac coordination.',
  },
  {
    title: 'Readiness & Compliance',
    description:
      'Clinical documentation, infection prevention, equipment checklists, and regulatory preparedness briefings.',
  },
];

export const CLINICAL_EDUCATION: ClinicalEducationItem[] = [
  {
    title: 'Nurse Anaesthesia Training (Planned)',
    institution: 'Jos University Teaching Hospital, Jos, Plateau State',
    detail: 'Post-Basic Training · Apr 2028 – Nov 2029',
  },
  {
    title: 'Registered Nurse (RN)',
    institution: 'College of Nursing Mkar, Gboko, Benue State',
    detail: 'Nov 2014 – May 2019 · Licensed Clinical Practice',
  },
  {
    title: 'Life Support & Safety Compliance',
    institution: 'BLS / ALS & Industrial Health Readiness',
    detail: 'OSHA, IMCA & SOLAS Operational Exposure',
  },
];

export const CLINICAL_EXPERIENCE: ClinicalExperienceItem[] = [
  {
    role: 'Site Medic',
    organization: 'Sterling Oil Exploration & Energy Production Co. Ltd.',
    organizationUrl: 'https://stoilmgt.com/',
    organizationNote: 'Full-time',
    period: 'Jun 2025 – Present · Agge Mouth, Bayelsa · On-site',
    highlights: [
      'Deliver 24/7 acute, trauma, and emergency medical care in high-risk operational settings, including burns, fractures, chemical exposures, and decompression sickness.',
      'Stabilize and monitor critically ill patients using advanced life support protocols while coordinating helicopter and boat medevac operations with HSE and rig crews.',
      'Maintain OSHA, IMCA, and SOLAS-compliant clinical records, manage life-saving drug/AED inventories, and deliver BLS and emergency drill training to non-medical teams.',
      'Lead occupational health screenings, hygiene inspections, and infectious disease preparedness in remote environments.',
    ],
  },
  {
    role: 'Site Medic',
    organization: 'Onshore Construction FZE',
    organizationUrl: 'https://www.onshoreconstruction.com/',
    organizationNote: 'Dangote Refinery & Fertiliser Project',
    period: 'Dec 2021 – May 2025 · Ibeju-Lekki, Lagos · On-site',
    highlights: [
      'Delivered 24/7 emergency and primary medical care across ISO-certified EPC and oil & gas construction operations.',
      'Assessed acute conditions, monitored vital signs and lung function, stabilized life-threatening emergencies, and led on-site emergency response teams.',
      'Managed medical inventories, maintained compliant clinical records, and collaborated with multidisciplinary QHSE teams to uphold site safety standards.',
    ],
  },
  {
    role: 'Staff Nurse',
    organization: 'Famous Hospital, Ibeju-Lekki, Lagos',
    period: 'Apr 2021 – Dec 2021 · Lagos · On-site',
    highlights: [
      'Managed acute and chronic patient care in an inpatient and outpatient clinical setting.',
      'Performed wound care, aseptic dressing, and infection control procedures.',
      'Administered medications, monitored treatment-plan adherence, and educated patients on recovery and disease prevention.',
    ],
  },
  {
    role: 'Staff Nurse',
    organization: 'Magani Clinic, Bauchi',
    period: 'Sept 2019 – Oct 2020 · Bauchi · On-site',
    highlights: [
      'Conducted patient assessments and vital-sign monitoring across primary care clinics.',
      'Administered medications and assisted clinicians with diagnostic procedures.',
      'Educated patients on chronic disease management and treatment adherence.',
    ],
  },
  {
    role: 'Student Nurse — Rotational Clinical Placements',
    organization: 'College of Nursing Mkar Clinical Rotations',
    period: '2014 – 2016 · Benue State',
    summary: 'Rotational placements across general, psychiatric, and rehabilitation healthcare settings.',
    highlights: [
      'NKST Rehabilitation Centre, Mkar',
      'General Hospital, Gboko & Comprehensive Health Centre, Gboko',
      'Federal Medical Centre, Makurdi – Psychiatric Unit',
    ],
  },
];

/**
 * Active Clinical Profile (Live Site)
 * Ritji Ishaku, RN — Registered Nurse
 */
export const activeProfile: ClinicalProfile = {
  brandSubtitle: 'RN · Registered Nurse',
  roleLabel: 'Ritji Ishaku, RN · Registered Nurse',
  availabilityBadge: 'Available for Clinical Roles',
  metaTitle: 'Ritji Ishaku, RN | Perioperative & Emergency Nurse',
  metaDescription:
    'Registered Nurse with 7+ years across acute, perioperative, and emergency care. Open to hospital, surgical, academic, and remote-site roles.',
  eyebrow: 'Registered Nurse · Perioperative & Emergency Care',
  headline: 'Perioperative and emergency nursing.',
  headlineAccent: 'Calm, precise care in high-risk settings.',
  subheadline:
    'Registered Nurse with 7+ years across acute, perioperative, and emergency care. Open to hospital, surgical, academic, and remote-site roles.',
  verificationBullets: [
    'Registered Nurse (RN) · Licence details available in CV',
    '7+ Years Frontline Clinical & Emergency Response Experience',
    'Open to Hospital, Surgical, Academic & Remote-Site Roles',
  ],
  cvPath: '/cv/ritji-ishaku-clinical-cv.pdf',
  cvLabel: 'Download Clinical CV',
  headshotUrl: '/images/ritjiishaku-profile.png',
  testimonial: {
    quote:
      'Mr. Ritji Messiah Ishaku is well versed with the latest nursing skills in handling elective and emergency cases. He is very reliable, punctual, hardworking, and sincere to his nursing profession and duties.',
    author: 'Dr. Girish Shastry, MBBS',
    role: 'Medical Officer, Onshore Construction FZE · Dangote Fertiliser & Refinery Project, Lagos',
  },
  snapshot: [
    {
      value: '7+ Years',
      label: 'Acute, perioperative & emergency care',
    },
    {
      value: 'RN',
      label: 'Registered Nurse',
    },
    {
      value: 'Core Practice',
      label: 'Assessment, emergency response & stabilization',
    },
    {
      value: 'Role Fit',
      label: 'Hospital, surgical, academic & remote-site',
    },
  ],
  scope: CLINICAL_SCOPE,
  education: CLINICAL_EDUCATION,
  experience: CLINICAL_EXPERIENCE,
  milestone: {
    eyebrow: 'Featured Clinical Milestone',
    title: 'Offshore & Maritime Ebola Virus Disease Preparedness Briefing',
    description:
      'Represented Tununak Oil and Gas Field and STOIL Management in delivering an operational EVD preparedness briefing to regulators including the Federal Ministry of Health, Port Health Services, WHO, and the Bayelsa State Ministry of Health.',
    stakeholders: [
      'Federal Ministry of Health',
      'Port Health Services',
      'World Health Organization (WHO)',
      'Bayelsa State Ministry of Health',
    ],
  },
  timelineHeading: 'Clinical Experience & Direction',
  timelineSubtext:
    'Seven years of frontline acute, perioperative, and emergency care, with specialty training planned.',
  timeline: [
    {
      phase: '2028–2029',
      title: 'Post-Basic Nurse Anaesthesia Training',
      description:
        'Planned specialty training in Northern Nigeria, subject to admission and program confirmation.',
      status: 'upcoming',
    },
    {
      phase: 'Following specialty training',
      title: 'Offshore & High-Acuity Clinical Roles',
      description:
        'Interested in offshore and remote-site roles that match my anaesthesia, emergency-care, and industrial clinical experience. Required licences and certifications remain employer and contract dependent.',
      status: 'upcoming',
    },
    {
      phase: 'Long-term study',
      title: 'Clinical or Health Systems MSc',
      description:
        'Potential postgraduate study may include perioperative/critical care, occupational or public health, or health systems—selected based on relevance and accreditation.',
      status: 'future',
    },
  ],
  beyondClinicalIntro:
    'I bring frontline clinical experience into product design, full-stack development, and practical automation for healthcare workflows.',
};

export const CLINICAL_PROCEDURES = [
  'Anaesthesia Machine Pre-Checks',
  'Airway Adjuncts & Intubation Support',
  'Multiparameter Monitoring',
  'Trauma Triage & IV Cannulation',
  'BLS / ALS Protocols',
] as const;

export const RELIABILITY_GUARDRAILS = [
  {
    title: 'Human Review & Escalation',
    description:
      'High-stakes actions, low-confidence outputs, and edge cases route to a person with context—never silent auto-approval.',
  },
  {
    title: 'Grounded Data & Sources',
    description:
      'Assistants and workflows answer from approved product data, docs, and records, with clear boundaries when information is missing.',
  },
  {
    title: 'Access, Privacy & Audit Boundaries',
    description:
      'Role-scoped credentials, minimal data retention, and structured action logs keep automation accountable and easy to trace.',
  },
] as const;

export const SUPPORTING_CAPABILITIES = [
  {
    title: 'Data Engineering',
    description:
      'Clean document chunking, SQL/Airtable schemas, and structured pipelines for accurate RAG and reporting.',
  },
  {
    title: 'Rapid Web & Software',
    description:
      'Custom web apps, APIs, and webhooks (Python, TypeScript, Astro, Supabase) when no-code tools hit a limit.',
  },
  {
    title: 'Human-Centered UI',
    description:
      'Clear, mobile-first interfaces designed around real frontline workflows so teams actually use what gets built.',
  },
] as const;

export const TECHNICAL_TRACKS: TechnicalTrack[] = [
  {
    slug: 'product-engineering',
    title: 'Healthcare Product Engineering & Rapid MVPs',
    shortTitle: 'Product Engineering',
    tagline: 'Design, Build & Automate',
    accentColor: 'violet',
    availabilityBadge: 'Available for Healthcare Product Builds',
    heroHeadline: 'Build healthcare products around real clinical workflows.',
    positioningSummary:
      'For healthcare founders and clinical teams, I turn workflow problems into usable digital products. With 7+ years as a Registered Nurse across acute, perioperative, and emergency care, I bring frontline context to product design, full-stack MVPs, and practical automation.',
    homeDescription:
      'Product design, full-stack MVP development, and practical automation for healthcare founders and clinical teams, grounded in 7+ years of frontline nursing experience.',
    services: [
      'Clinical Workflow Product Design (Figma): Dev-ready UI, user flows, and clickable prototypes grounded in frontline clinical workflows and the people who use them.',
      'Healthcare MVP Build: Tested, deployed, maintainable web software (auth, data, APIs) delivered through an AI-assisted build workflow for speed without fragile shortcuts.',
      'AI Automation & Workflows: Practical agents, RAG assistants, and operations automations for healthcare documentation and workflows.',
    ],
    certification: {
      title: 'AI Automation Engineer — Build LLM Apps and AI Agents',
      subtitle: '8-Week Intensive Certification (Including 2-Week Capstone Hackathon)',
      details:
        'Hands-on certification covering LLM apps, RAG (ChromaDB & FAISS), n8n workflows, LangChain, LangGraph, CrewAI multi-agent systems, WhatsApp Business API, and production deployment.',
    },
    cvPath: '/cv/ritji-ishaku-ai-automation-cv.pdf',
    cvLabel: 'Download AI Automation CV',
    skills: [
      'Figma',
      'Product Design & Prototyping',
      'TypeScript',
      'Astro / Next.js',
      'Python',
      'APIs & Webhooks',
      'Supabase / Postgres',
      'OpenAI API',
      'LangChain / LangGraph',
      'n8n & Workflow Automation',
      'RAG (ChromaDB / FAISS)',
      'WhatsApp / Telegram Bots',
    ],
    projects: [
      {
        slug: 'end-to-end-mvp-cms-platform',
        title: 'End-to-End Product MVP & Self-Hosted CMS',
        summary:
          'A launched web product built from Figma design system to full-stack Astro/Supabase application, with an automated CMS and contact workflow—design, build, and automation in one delivery.',
        problem:
          'A multidisciplinary practice needed one credible web product serving clinical visitors and startup founders without hardcoded pages or manual PDF swaps.',
        solution:
          'Designed the typographic system, layouts, and user flows in Figma (Playfair Display + DM Sans, light-only tokens), built the server-rendered Astro + TypeScript app with Supabase Auth, Postgres, and Storage, and wired a session-protected /admin CMS with live content overrides, automated image/CV uploads, and WhatsApp/contact handoff.',
        result:
          'Launched at ritjiishaku.com as a maintainable MVP where copy, case studies, blog posts, and CV PDFs are published through the CMS with no redeploy—proving the full Figma → full-stack build → automation → launch workflow.',
        role: 'Product Engineer',
        timeline: '4 Weeks',
        category: 'Full-stack',
        tags: ['Figma', 'Product Design', 'Astro', 'TypeScript', 'Supabase', 'Workflow Automation', 'Vercel'],
        coverImage: '/images/projects/mvp-end-to-end.png',
        liveUrl: 'https://ritjiishaku.vercel.app/',
        githubUrl: 'https://github.com/ritjiishaku/ritjiishaku-portfolio.git',
      },
      {
        slug: 'lafiyanku-ai-discharge-documentation',
        title: 'Lafiyanku — AI Discharge Documentation for Nigerian Hospitals',
        summary:
          'AI-powered clinical discharge documentation platform generating FMOH-aligned discharge summaries and patient-friendly instructions in English, Hausa, Yoruba, and Igbo.',
        problem:
          'Hospital discharge summaries are often English-only, clinically dense, and inconsistent across clinicians—leaving patients unclear on home care while paper records leave incomplete audit trails.',
        solution:
          'Built a Next.js, TypeScript, and Supabase (Postgres) web platform generating standardized FMOH-aligned discharge summaries in four Nigerian languages with immutable digital audit logs, NDPR safeguards, and 3G/Android 8+ compatibility.',
        result:
          'Live production healthcare AI platform delivering accessible multilingual discharge instructions and 100% digital audit trails across low-bandwidth clinical environments.',
        role: 'Founder & Product Engineer',
        timeline: 'Production',
        category: 'AI Automation',
        tags: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'AI Automation', 'Healthcare AI', 'NDPR Compliant'],
        coverImage: '/images/projects/lafiyanku-hero-navbar.png',
        liveUrl: 'https://lafiyanku.vercel.app/',
        githubUrl: 'https://github.com/ritjiishaku/lafiyanku',
      },
      {
        slug: 'gifts-by-vf-storefront',
        title: 'Gifts by VF — Storefront & Sales Portal',
        summary:
          'A CMS-managed storefront for personalised gifts, custom jewellery, and branded items, with a searchable catalogue, server-rendered product pages, and direct WhatsApp ordering.',
        problem:
          'The business needed one place to manage a varied gift catalogue and receive orders through WhatsApp while attributing referrals to sales reps without adding a traditional checkout flow.',
        solution:
          'Built a Next.js 15 and React 19 storefront backed by Supabase/Postgres, with server-rendered catalogue and product pages, an owner-managed CMS, image uploads and migration, pre-filled WhatsApp order links, product sharing, and a sales-rep portal for referrals, PIN login, order and payout history, and notifications.',
        result:
          'Launched a crawlable storefront where customers browse gift collections and order directly through WhatsApp, while the owner manages catalogue content and the portal tracks referrals, orders, commissions, and payouts.',
        role: 'Full-Stack Product Engineer',
        category: 'Full-stack',
        tags: ['Next.js 15', 'React 19', 'JavaScript', 'Supabase', 'Postgres', 'WhatsApp Ordering', 'Vercel'],
        coverImage: '/images/projects/gifts-by-vf-storefront.jpg',
        liveUrl: 'https://giftsbyvf.vercel.app/',
        githubUrl: 'https://github.com/ritjiishaku/gifts-by-vf',
      },
      {
        slug: 'awwalshop-luxury-whatsapp-storefront',
        title: 'Awwalshop — Luxury Catalogue & WhatsApp Storefront',
        summary:
          'A modern African luxury catalogue for jewellery, fine timepieces, and bespoke traditional attire, with browsable product pages and concierge-led WhatsApp ordering.',
        problem:
          'Customers needed a polished way to discover a varied luxury catalogue, review product pricing and availability, and start an order without leaving for a checkout flow. The business also needed protected tools to maintain products, categories, collections, and media.',
        solution:
          'Built a Next.js 16.5 and React 19 storefront with a PostgreSQL/Prisma-backed catalogue and a protected NextAuth admin. Customers can browse published products, check prices and availability, adjust quantities, share product links, and send prefilled order details to WhatsApp; administrators manage products, categories, collections, media, and storefront settings.',
        result:
          'Launched a crawlable storefront where customers can explore curated pieces and start product-specific WhatsApp orders, while the business maintains its catalogue through a protected admin without a traditional checkout.',
        category: 'Full-stack',
        tags: ['Next.js 16.5', 'React 19', 'TypeScript', 'PostgreSQL', 'Prisma', 'NextAuth', 'WhatsApp Ordering', 'Vercel'],
        coverImage: '/images/projects/awwalshop-storefront.jpg',
        liveUrl: 'https://awwalshop.vercel.app/',
        githubUrl: 'https://github.com/ritjiishaku/awwalshop.git',
      },
    ],
  },
];

export type BlogCategory = 'clinical' | 'ai-automation';

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  bodyMarkdown: string;
  category: BlogCategory;
  coverImageUrl?: string;
  published: boolean;
  publishedAt?: string;
  seoTitle?: string;
  seoDescription?: string;
  customFields?: FlexibleField[];
  customSections?: FlexibleSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'what-makes-a-clinical-ai-assistant-safe',
    title: 'What Makes a Clinical AI Assistant Safe to Deploy',
    excerpt:
      'A practical checklist for healthcare teams: grounded answers, human escalation, audit trails, and the failure modes to design for before go-live.',
    category: 'ai-automation',
    published: true,
    publishedAt: '2026-03-01',
    seoTitle: 'What Makes a Clinical AI Assistant Safe to Deploy | Ritji Ishaku',
    seoDescription:
      'A practical checklist for deploying clinical AI assistants safely: grounded retrieval, human escalation, audit trails, and common failure modes.',
    bodyMarkdown: `## Safety starts before the model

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

A useful clinical assistant is bounded. It answers what it can prove, escalates what it cannot, and leaves evidence behind.`,
  },
  {
    slug: 'whatsapp-booking-workflows-that-dont-drop-leads',
    title: 'WhatsApp Booking Workflows That Don’t Drop Leads',
    excerpt:
      'How to structure WhatsApp intake, qualification, and booking handoff so fast replies don’t turn into missed appointments or messy CRM data.',
    category: 'ai-automation',
    published: true,
    publishedAt: '2026-02-15',
    seoTitle: 'WhatsApp Booking Workflows That Don’t Drop Leads | Ritji Ishaku',
    seoDescription:
      'A practical guide to WhatsApp booking workflows: intake, qualification, booking handoff, reminders, and CRM sync without dropping leads.',
    bodyMarkdown: `## Speed is not the same as completion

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

Good WhatsApp automation feels quick to the user and orderly to the team. The real win is fewer dropped leads, not just faster replies.`,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getPostsByCategory(category: BlogCategory): BlogPost[] {
  return BLOG_POSTS.filter((post) => post.category === category && post.published);
}

export function getTrackBySlug(slug: string): TechnicalTrack | undefined {
  return TECHNICAL_TRACKS.find((track) => track.slug === slug);
}

export function getOtherTracks(currentSlug: TrackSlug): TechnicalTrack[] {
  return TECHNICAL_TRACKS.filter((track) => track.slug !== currentSlug);
}
