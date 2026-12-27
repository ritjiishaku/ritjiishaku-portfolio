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

export interface Project {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  solution: string;
  result: string;
  role?: string;
  timeline?: string;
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
];

/**
 * Active Clinical Profile (Live Site)
 * Ritji Ishaku, RN — Registered Nurse
 */
export const activeProfile: ClinicalProfile = {
  brandSubtitle: 'RN · Registered Nurse',
  roleLabel: 'Ritji Ishaku, RN · Registered Nurse',
  availabilityBadge: 'Available for Clinical Roles',
  metaTitle: 'Ritji Ishaku, RN · Registered Nurse',
  metaDescription:
    'Registered Nurse with 7+ years of frontline acute, hospital, and emergency care experience across perioperative and high-risk settings.',
  eyebrow: 'Ritji Ishaku, RN · Registered Nurse',
  headline: 'Safe perioperative care.',
  headlineAccent: 'Calm emergency response.',
  subheadline:
    'Registered Nurse with 7+ years of frontline acute, hospital, and emergency care experience across perioperative and high-risk settings.',
  verificationBullets: [
    'Registered Nurse (RN) · Licence status available in CV',
    '7+ Years Frontline Clinical & Emergency Response Experience',
    'Open to Hospital, Surgical & Academic Roles',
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
      label: 'Perioperative & emergency care',
    },
    {
      value: 'RN',
      label: 'Registered Nurse',
    },
    {
      value: 'Core Scope',
      label: 'Anaesthesia, airway & resuscitation',
    },
    {
      value: 'Versatile Roles',
      label: 'Hospitals, surgery & academia',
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
  timelineHeading: 'Clinical & Academic Trajectory.',
  timelineSubtext:
    'Clinical anaesthesia, emergency response, and healthcare systems.',
  timeline: [
    {
      phase: 'Experience',
      title: 'Site Medic — Industrial, Construction & Oil & Gas Operations',
      description:
        '7+ years delivering frontline clinical care, trauma stabilization, occupational health, and emergency preparedness across diverse, high-risk environments.',
      highlights: [
        'Sterling Oil Exploration & Energy Production Co. Ltd. (June 2025 — Present): 24/7 emergency response, air/sea medevac coordination, BLS/ALS protocols, and OSHA/IMCA/SOLAS-compliant EMR.',
        'Onshore Construction Company Pvt. Ltd. (OCCPL Clinic, Lekki FTZ, Dec 2021 — May 2025): Continuous clinical support, trauma stabilization, and occupational health.',
        'Famous Hospital, Ibeju-Lekki (Apr 2021 — Dec 2021) & Magani Clinic, Bauchi (Sept 2019 — Oct 2020): Acute and chronic hospital ward care.',
      ],
      status: 'current',
    },
    {
      phase: '2028–2029',
      title: 'Post-Basic Nurse Anaesthesia Training',
      description:
        'Planned 18-month specialty training in Northern Nigeria at Jos University Teaching Hospital, Jos, Plateau State.',
      status: 'upcoming',
    },
    {
      phase: 'Postgraduate',
      title: 'BNSc / MSc Health Informatics & PhD',
      description:
        'Focusing on AI applications in perioperative and critical care.',
      status: 'future',
    },
  ],
  beyondClinicalIntro:
    'I help startups move from idea to a testable MVP, combining product design, full-stack development, and practical AI automation.',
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
    slug: 'ux-ui',
    title: 'UX/UI Design',
    shortTitle: 'UX/UI Design',
    tagline: 'Product & Clinical UX',
    accentColor: 'rose',
    availabilityBadge: 'Available for UX/UI & Product Design',
    heroHeadline: 'Human-Centered Interfaces Built for High-Stakes Clarity.',
    positioningSummary:
      'I design calm, intuitive digital products and clinical interfaces grounded in real frontline workflows—eliminating cognitive friction for nurses, clinicians, and busy operational teams.',
    homeDescription:
      'Designing friction-free clinical interfaces, patient journeys, and web product systems.',
    services: [
      'Audit clinic or SaaS user journeys to eliminate intake, booking, and onboarding friction.',
      'Design responsive Figma wireframes, high-contrast clinical UIs, and reusable design systems.',
      'Prototype and usability-test mobile-first workflows tailored for busy frontline teams.',
    ],
    cvPath: '/cv/ritji-ishaku-clinical-cv.pdf',
    cvLabel: 'Download Available CV',
    skills: [
      'UX Research',
      'Information Architecture',
      'Wireframing & Prototyping',
      'Design Systems',
      'Figma',
      'Responsive Web UI',
      'Clinical Workflow Mapping',
      'Accessibility (WCAG)',
      'Usability Testing',
    ],
    projects: [
      {
        slug: 'clinic-intake-ux-system',
        title: 'Clinic Front-Desk & Patient Intake UX System',
        summary:
          'Mobile-first intake and triage interface designed for private clinics transitioning away from paper forms and ad-hoc WhatsApp threads.',
        problem:
          'Front-desk staff and nurses spent up to 20 minutes manually transcribing paper intake forms while juggling walk-in patients and WhatsApp inquiries.',
        solution:
          'Mapped the end-to-end ward and reception flow to design a three-step mobile intake flow and staff dashboard built around clear visual hierarchy and zero-training usability.',
        result:
          'Structured clinical intake screens ready for WhatsApp and web deployment, reducing perceived onboarding friction for non-technical clinic staff.',
        role: 'Lead UX/UI Designer',
        timeline: '4 Weeks',
        tags: ['Clinical UX', 'Mobile-First UI', 'User Flows', 'Design System'],
        coverImage: '/images/projects/ux-clinic-intake.svg',
      },
      {
        slug: 'unified-clinical-brand-system',
        title: 'Ritji Ishaku Unified Clinical & Technical Brand System',
        summary:
          'Editorial design system and multi-track information architecture unifying clinical credentials with four distinct technical disciplines.',
        problem:
          'Multidisciplinary practitioners often confuse recruiters and clients when clinical nursing credentials and software/AI portfolios compete on a single cluttered page.',
        solution:
          'Established a calm navy-and-off-white typographic system (Playfair Display + DM Sans) with subtle track-scoped accent tokens and progressive disclosure.',
        result:
          'Delivered a cohesive, responsive, server-rendered architecture that positions clinical authority first while guiding technical visitors into focused case studies.',
        role: 'Product Designer & Frontend Architect',
        timeline: '2 Weeks',
        tags: ['Design Tokens', 'Typography', 'Information Architecture', 'Tailwind CSS'],
        coverImage: '/images/projects/ux-brand-system.svg',
        liveUrl: SITE_CONFIG.siteUrl,
      },
      {
        slug: 'perioperative-readiness-ui',
        title: 'Perioperative Checklist & Emergency Readiness UI',
        summary:
          'Tablet-friendly perioperative safety and remote clinic readiness checklist interface tailored for rapid pre-procedure verification.',
        problem:
          'Remote site clinics and busy surgical teams rely on dense paper checklists that are slow to audit under time pressure.',
        solution:
          'Designing a high-contrast, touch-friendly checklist prototype focused on airway readiness, medication verification, and rapid incident escalation.',
        result:
          'Interactive Figma prototype and usability walkthrough currently in production.',
        role: 'Product & Clinical UX Designer',
        timeline: 'In Progress',
        tags: ['Healthcare UI', 'Prototyping', 'Airway Safety'],
        coverImage: '/images/projects/ux-perioperative-checklist.svg',
        status: 'coming-soon',
      },
    ],
  },
  {
    slug: 'software-engineering',
    title: 'Software Development & Engineering',
    shortTitle: 'Software Engineering',
    tagline: 'Full-Stack & Web Systems',
    accentColor: 'indigo',
    availabilityBadge: 'Available for Software & MVP Builds',
    heroHeadline: 'Reliable Web Software & Lean MVPs Engineered to Ship.',
    positioningSummary:
      'I build fast, maintainable web applications and MVPs using modern TypeScript, Astro, Python, and agentic engineering workflows—translating operational bottlenecks into clean production software.',
    homeDescription:
      'Building fast, maintainable web applications, internal tools, and lean health-tech MVPs.',
    services: [
      'Build fast, SEO-ready web applications and conversion landing pages using Astro, TypeScript, and Tailwind.',
      'Ship functional health-tech or B2B MVPs rapidly with Python, Streamlit, REST APIs, and modern tooling.',
      'Connect web frontends cleanly with forms, booking flows, CRMs, and webhook-driven backends.',
    ],
    cvPath: '/cv/ritji-ishaku-clinical-cv.pdf',
    cvLabel: 'Download Available CV',
    skills: [
      'TypeScript',
      'Astro',
      'JavaScript (ES6+)',
      'HTML5 & CSS3',
      'Tailwind CSS',
      'Python',
      'REST APIs',
      'Streamlit & Gradio',
      'Git & GitHub',
      'Vercel Deployment',
      'Agentic Coding',
    ],
    projects: [
      {
        slug: 'multi-track-portfolio-architecture',
        title: 'Clinical & Multi-Track Portfolio + Custom CMS',
        summary:
          'Server-rendered Astro + TypeScript portfolio backed by Supabase (Auth, Postgres, Storage) with a custom /admin CMS for live copy, media, and PDF CV management.',
        problem:
          'Maintaining separate sites or hardcoded pages for clinical nursing and four technical tracks creates duplicated layouts and brittle updates.',
        solution:
          'Architected a typed data model with local defaults (src/data/portfolio.ts) and a Supabase CMS powering dynamic routes (/works/[slug]), modular Astro components, and Formspree/WhatsApp integrations.',
        result:
          'Server-rendered pages with clean URLs, fast loads, and effortless addition of new projects and CV assets via the /admin CMS.',
        role: 'Full-Stack Web Engineer',
        timeline: '2 Weeks',
        tags: ['Astro', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel SSR'],
        coverImage: '/images/projects/swe-portfolio-architecture.svg',
        liveUrl: SITE_CONFIG.siteUrl,
        githubUrl: SITE_CONFIG.github,
      },
      {
        slug: 'health-business-mvp-builds',
        title: 'Health & Business MVP Rapid Builds',
        summary:
          'End-to-end functional web prototypes and Streamlit/Gradio applications built through agentic coding workflows for early-stage founders.',
        problem:
          'Clinics and founders frequently stall between an operational idea and a testable software product due to slow, over-engineered build cycles.',
        solution:
          'Combined lean product scoping, API integration, and rapid full-stack prototyping to move from problem brief to deployed web interfaces quickly.',
        result:
          'Delivered four portfolio-ready production applications during intensive engineering certification and client sprints.',
        role: 'MVP Software Engineer',
        timeline: '8 Weeks',
        tags: ['MVP Development', 'Python', 'Streamlit', 'API Integration'],
        coverImage: '/images/projects/swe-mvp-builds.svg',
      },
      {
        slug: 'clinic-scheduling-micro-app',
        title: 'Clinic Scheduling & Notification Micro-App',
        summary:
          'Lightweight patient appointment portal with automated confirmation hooks and clinician schedule views for outpatient practices.',
        problem:
          'Small outpatient practices need clean web scheduling without paying for bloated enterprise EHR suites.',
        solution:
          'Building a TypeScript web frontend backed by webhook-driven calendar sync and automated patient reminders.',
        result:
          'Repository, architecture diagram, and live deployment walkthrough currently being finalized.',
        role: 'Full-Stack Developer',
        timeline: 'In Progress',
        tags: ['TypeScript', 'Web App', 'REST APIs'],
        coverImage: '/images/projects/swe-clinic-scheduling.svg',
        status: 'coming-soon',
      },
    ],
  },
  {
    slug: 'product-engineering',
    title: 'Product Engineering & Rapid MVPs',
    shortTitle: 'Product Engineering',
    tagline: 'Design, Build & Automate',
    accentColor: 'violet',
    availabilityBadge: 'Available for Startup MVP Builds',
    heroHeadline: 'From idea to a working MVP in weeks, not months.',
    positioningSummary:
      'Software engineer who designs in Figma and builds AI-powered automations to support focused, maintainable MVP launches.',
    homeDescription:
      'Design in Figma, build the full-stack product, and wire in AI automations—ship a production-ready MVP fast.',
    services: [
      'Product Design (Figma): Dev-ready UI, user flows, and clickable prototypes grounded in real user goals—so the build starts with clarity, not guesswork.',
      'Full-Stack MVP Build: Tested, deployed, maintainable web software (auth, data, APIs) delivered through an AI-assisted build workflow for speed without fragile shortcuts.',
      'AI Automation & Workflows: Reliable agents, RAG assistants, and ops automations (WhatsApp, CRM, internal tools) built into the product from day one.',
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
        tags: ['Figma', 'Product Design', 'Astro', 'TypeScript', 'Supabase', 'Workflow Automation', 'Vercel'],
        coverImage: '/images/projects/mvp-end-to-end.svg',
        liveUrl: SITE_CONFIG.siteUrl,
        githubUrl: SITE_CONFIG.github,
      },
      {
        slug: 'whatsapp-clinic-receptionist-bot',
        title: '24/7 AI WhatsApp Clinic Receptionist & Triage Bot',
        summary:
          'Automated WhatsApp Business assistant handling patient FAQs, appointment booking, and pre-visit reminders without overwhelming front-desk staff.',
        problem:
          'Private clinics lose patients and revenue daily when WhatsApp messages go unanswered after hours or appointments are forgotten without automated reminders.',
        solution:
          'Built a conversational workflow connecting WhatsApp Business API, structured LLM function calling, and calendar/CRM webhooks with clear escalation paths to human staff.',
        result:
          'Designed to provide continuous 24/7 coverage for routine booking and clinic inquiries while reducing repetitive front-desk work.',
        role: 'AI Automation Engineer',
        timeline: '3 Weeks',
        tags: ['WhatsApp API', 'n8n', 'OpenAI API', 'Healthcare Automation'],
        coverImage: '/images/projects/ai-whatsapp-bot.svg',
      },
      {
        slug: 'multi-agent-rag-assistant',
        title: 'Multi-Agent Knowledge & Operations Assistant (RAG)',
        summary:
          'Role-based multi-agent workflow paired with vector-indexed SOP documents for fast, grounded operational and clinical policy retrieval.',
        problem:
          'Teams waste time searching scattered PDFs, Google Docs, and chat logs for protocol answers and standard operating procedures.',
        solution:
          'Implemented document chunking and semantic indexing in ChromaDB/FAISS orchestrated via LangGraph/CrewAI role-based agents with strict context boundaries.',
        result:
          'Delivered as a deployed capstone-grade AI system demonstrating grounded retrieval, memory management, and automated reporting.',
        role: 'AI Systems Architect',
        timeline: '2 Weeks (Capstone)',
        tags: ['LangGraph', 'CrewAI', 'ChromaDB', 'RAG'],
        coverImage: '/images/projects/ai-multi-agent-rag.svg',
      },
      {
        slug: 'patient-intake-followup-engine',
        title: 'Automated Patient Intake & Follow-Up Engine',
        summary:
          'End-to-end n8n automation linking digital intake forms, Airtable/Google Sheets records, and timed post-visit follow-up sequences.',
        problem:
          'Manual follow-ups happen only when staff remember, leaving patients disconnected after their initial consultation.',
        solution:
          'Engineered branching n8n workflows with error handling, CRM/Airtable synchronization, and scheduled reminder triggers.',
        result:
          'Designed to reduce repetitive manual data entry and support consistent post-visit touchpoints across the patient lifecycle.',
        role: 'Workflow Automation Engineer',
        timeline: '2 Weeks',
        tags: ['n8n', 'Airtable', 'Webhooks', 'Workflow Automation'],
        coverImage: '/images/projects/ai-intake-engine.svg',
      },
    ],
  },
  {
    slug: 'data-engineering',
    title: 'Data Engineering',
    shortTitle: 'Data Engineering',
    tagline: 'Pipelines & Clinical Analytics',
    accentColor: 'emerald',
    availabilityBadge: 'Available for Data Pipeline & Analytics Work',
    heroHeadline: 'Structured Pipelines Turning Operational Noise into Insight.',
    positioningSummary:
      'I build clean data ingestion pipelines, structured schemas, and operational reporting workflows so healthcare and service teams can track utilization, bottlenecks, and outcomes reliably.',
    homeDescription:
      'Structuring ingestion pipelines, relational schemas, and operational reporting for decision-making.',
    services: [
      'Build ETL/ELT pipelines for healthcare and service businesses, syncing APIs, forms, Airtable, and spreadsheets.',
      'Build document chunking, metadata extraction, and vector indexing workflows for AI/RAG readiness.',
      'Create operational reports for bookings, sales, utilization, no-shows, and service quality.',
    ],
    cvPath: '/cv/ritji-ishaku-clinical-cv.pdf',
    cvLabel: 'Download Available CV',
    skills: [
      'Python',
      'SQL',
      'ETL / ELT Pipelines',
      'Data Modeling',
      'Vector Indexing (ChromaDB / FAISS)',
      'API Data Ingestion',
      'Airtable & Google Sheets Sync',
      'Data Quality & Validation',
      'Operational Dashboards',
    ],
    projects: [
      {
        slug: 'clinical-intake-utilization-pipeline',
        title: 'Clinical Intake & Appointment Utilization Pipeline',
        summary:
          'Automated ingestion and normalization pipeline converting fragmented clinic booking logs and intake submissions into structured reporting tables.',
        problem:
          'Clinics operating on WhatsApp and paper records have zero visibility into no-show rates, peak demand hours, or service-line retention.',
        solution:
          'Designed an automated extraction and validation workflow normalizing intake timestamps, visit types, and follow-up statuses into a unified tabular store.',
        result:
          'Gives clinic leads actionable visibility into service utilization and missed-appointment patterns without manual spreadsheet compilation.',
        role: 'Data Pipeline Engineer',
        timeline: '3 Weeks',
        tags: ['ETL', 'Data Normalization', 'Python', 'Operational Analytics'],
        coverImage: '/images/projects/data-intake-pipeline.svg',
      },
      {
        slug: 'document-chunking-embedding-pipeline',
        title: 'Unstructured Document Chunking & Embedding Pipeline',
        summary:
          'Ingestion pipeline transforming clinical SOPs, operational manuals, and knowledge bases into clean, metadata-tagged vector embeddings.',
        problem:
          'Raw PDFs and multi-section guides degrade AI retrieval accuracy when split arbitrarily without metadata preservation.',
        solution:
          'Built a reproducible preprocessing pipeline handling text extraction, semantic chunk sizing, metadata tagging, and incremental indexing into ChromaDB and FAISS.',
        result:
          'Designed to support improved retrieval precision and traceability across downstream RAG assistants.',
        role: 'Data & AI Infrastructure Engineer',
        timeline: '2 Weeks',
        tags: ['Python', 'ChromaDB', 'FAISS', 'Data Preprocessing'],
        coverImage: '/images/projects/data-embedding-pipeline.svg',
      },
      {
        slug: 'perioperative-surveillance-schema',
        title: 'Perioperative & Site-Health Surveillance Schema',
        summary:
          'Normalized SQL/warehouse data model tracking clinical readiness metrics, occupational incidents, and perioperative safety indicators.',
        problem:
          'Field medical teams and clinical departments often track compliance and readiness metrics across disconnected spreadsheets.',
        solution:
          'Modeling a normalized relational schema with automated validation checks and KPI views for readiness audits.',
        result:
          'Schema ERD, SQL models, and benchmark documentation currently in progress.',
        role: 'Data Modeler',
        timeline: 'In Progress',
        tags: ['SQL', 'Data Modeling', 'Healthcare Data'],
        coverImage: '/images/projects/data-surveillance-schema.svg',
        status: 'coming-soon',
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
