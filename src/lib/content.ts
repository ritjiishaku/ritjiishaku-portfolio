import { getPublicSupabase, hasSupabaseEnv } from './supabase';
import {
  SITE_CONFIG as DEFAULT_SITE,
  activeProfile as DEFAULT_PROFILE,
  TECHNICAL_TRACKS as DEFAULT_TRACKS,
  BLOG_POSTS as DEFAULT_POSTS,
  type ClinicalProfile,
  type Project,
  type TechnicalTrack,
  type TrackSlug,
  type BlogPost,
  type BlogCategory,
} from '../data/portfolio';

export interface SiteSettings {
  name: string;
  email: string;
  linkedinUrl: string;
  whatsappUrl: string;
  whatsappDisplay: string;
  siteUrl: string;
  ogImageUrl: string;
}

export interface ContentBundle {
  site: SiteSettings;
  profile: ClinicalProfile;
  tracks: TechnicalTrack[];
}

const DEFAULT_SITE_SETTINGS: SiteSettings = {
  name: DEFAULT_SITE.name,
  email: DEFAULT_SITE.email,
  linkedinUrl: DEFAULT_SITE.linkedin,
  whatsappUrl: DEFAULT_SITE.whatsappUrl,
  whatsappDisplay: DEFAULT_SITE.whatsappDisplay,
  siteUrl: DEFAULT_SITE.siteUrl,
  ogImageUrl: `${DEFAULT_SITE.siteUrl}/og/og-social-preview.png`,
};

function safeJson<T>(value: unknown, fallback: T): T {
  if (value === null || value === undefined) return fallback;
  if (typeof value === 'string') {
    try {
      return JSON.parse(value) as T;
    } catch {
      return fallback;
    }
  }
  return value as T;
}

function containsSiteMedicReference(value: unknown): boolean {
  return /\bsite medic(?:ine)?\b/i.test(JSON.stringify(value));
}

function publicProfileText(value: unknown, fallback: string): string {
  return typeof value === 'string' && !containsSiteMedicReference(value) ? value : fallback;
}

function publicProfileData<T>(value: unknown, fallback: T): T {
  const parsed = safeJson(value, fallback);
  return containsSiteMedicReference(parsed) ? fallback : parsed;
}

function mapTestimonial(value: unknown): Project['testimonial'] {
  const testimonial = safeJson<Record<string, unknown> | null>(value, null);
  const quote = typeof testimonial?.quote === 'string' ? testimonial.quote.trim() : '';
  if (!quote) return undefined;

  const author = typeof testimonial?.author === 'string' ? testimonial.author.trim() : '';
  const role = typeof testimonial?.role === 'string' ? testimonial.role.trim() : '';
  return {
    quote,
    ...(author ? { author } : {}),
    ...(role ? { role } : {}),
  };
}

function mapSiteSettings(row: any): SiteSettings {
  return {
    name: row.name ?? DEFAULT_SITE_SETTINGS.name,
    email: row.email ?? DEFAULT_SITE_SETTINGS.email,
    linkedinUrl: row.linkedin_url ?? DEFAULT_SITE_SETTINGS.linkedinUrl,
    whatsappUrl: row.whatsapp_url ?? DEFAULT_SITE_SETTINGS.whatsappUrl,
    whatsappDisplay: row.whatsapp_display ?? DEFAULT_SITE_SETTINGS.whatsappDisplay,
    siteUrl: row.site_url ?? DEFAULT_SITE_SETTINGS.siteUrl,
    ogImageUrl: row.og_image_url ?? DEFAULT_SITE_SETTINGS.ogImageUrl,
  };
}

function mapClinicalProfile(row: any): ClinicalProfile {
  const cmsTimeline = safeJson(row.timeline, DEFAULT_PROFILE.timeline);
  const hasLegacyTrajectory =
    Array.isArray(cmsTimeline) &&
    cmsTimeline.some(
      (step: any) =>
        step?.phase === 'Experience' ||
        /Residency|BNSc \/ MSc Health Informatics/i.test(String(step?.title ?? ''))
    );
  const cmsEducation = safeJson(row.education, DEFAULT_PROFILE.education);
  const hasLegacyEducation =
    Array.isArray(cmsEducation) &&
    cmsEducation.some(
      (item: any) =>
        /Registered Nurse Anaesthetist|RN, RNA/i.test(String(item?.title ?? ''))
    );
  const cmsTimelineHeading = String(row.timeline_heading ?? '');
  const cmsTimelineSubtext = String(row.timeline_subtext ?? '');
  const hasLegacyTimelineHeading =
    /From Frontline|Nurse Anaesthesia & Health AI|Clinical & Academic Trajectory/i.test(cmsTimelineHeading);
  const hasLegacyTimelineSubtext =
    /leading into specialty|nurse anaesthesia residency|critical care informatics/i.test(cmsTimelineSubtext);

  return {
    brandSubtitle: publicProfileText(row.active_title ?? row.brand_subtitle, DEFAULT_PROFILE.brandSubtitle),
    roleLabel: publicProfileText(row.role_label ?? row.active_title, DEFAULT_PROFILE.roleLabel),
    availabilityBadge: publicProfileText(row.availability_badge, DEFAULT_PROFILE.availabilityBadge),
    metaTitle: publicProfileText(row.meta_title ?? row.active_title, DEFAULT_PROFILE.metaTitle),
    metaDescription: publicProfileText(row.meta_description ?? row.subheadline, DEFAULT_PROFILE.metaDescription),
    eyebrow: publicProfileText(row.eyebrow, DEFAULT_PROFILE.eyebrow),
    headline: publicProfileText(row.headline, DEFAULT_PROFILE.headline),
    headlineAccent: publicProfileText(row.headline_accent, DEFAULT_PROFILE.headlineAccent),
    subheadline: publicProfileText(row.subheadline, DEFAULT_PROFILE.subheadline),
    verificationBullets: publicProfileData(row.verification_bullets, DEFAULT_PROFILE.verificationBullets),
    cvPath: row.cv_url ?? DEFAULT_PROFILE.cvPath,
    cvLabel: row.cv_label ?? DEFAULT_PROFILE.cvLabel,
    headshotUrl: row.headshot_url || DEFAULT_PROFILE.headshotUrl,
    testimonial: mapTestimonial(row.testimonial),
    snapshot: publicProfileData(row.snapshot_cards, DEFAULT_PROFILE.snapshot),
    scope: DEFAULT_PROFILE.scope,
    education: hasLegacyEducation ? DEFAULT_PROFILE.education : cmsEducation,
    experience: safeJson(row.clinical_experience, DEFAULT_PROFILE.experience),
    milestone: safeJson(row.featured_milestone, DEFAULT_PROFILE.milestone),
    timelineHeading: hasLegacyTimelineHeading ? DEFAULT_PROFILE.timelineHeading : (row.timeline_heading ?? DEFAULT_PROFILE.timelineHeading),
    timelineSubtext: hasLegacyTimelineSubtext ? DEFAULT_PROFILE.timelineSubtext : (row.timeline_subtext ?? DEFAULT_PROFILE.timelineSubtext),
    timeline: hasLegacyTrajectory ? DEFAULT_PROFILE.timeline : cmsTimeline,
    beyondClinicalIntro: row.beyond_clinical_intro ?? DEFAULT_PROFILE.beyondClinicalIntro,
    customFields: safeJson(row.custom_fields, []),
    customSections: safeJson(row.custom_sections, []),
  };
}

function defaultProjectCategory(slug: unknown): string | undefined {
  if (typeof slug !== 'string') return undefined;
  for (const track of DEFAULT_TRACKS) {
    const match = track.projects.find((p) => p.slug === slug);
    if (match?.category) return match.category;
  }
  return undefined;
}

function mapProject(row: any): Project {
  const cmsCategory = typeof row.category === 'string' ? row.category.trim() : '';
  return {
    slug: row.slug,
    title: row.title,
    summary: row.summary ?? '',
    problem: row.problem ?? '',
    solution: row.solution ?? '',
    result: row.result ?? '',
    role: row.role ?? undefined,
    timeline: row.timeline ?? undefined,
    category: cmsCategory || defaultProjectCategory(row.slug),
    tags: safeJson(row.tags, []),
    coverImage: row.cover_image_url ?? '',
    galleryImages: safeJson(row.gallery_images, []),
    videoUrl: row.video_url ?? undefined,
    liveUrl: row.live_url ?? undefined,
    githubUrl: row.github_url ?? undefined,
    figmaUrl: row.figma_url ?? undefined,
    externalCaseStudyUrl: row.external_case_study_url ?? undefined,
    testimonial: mapTestimonial(row.testimonial),
    status: row.status ?? undefined,
    published: row.published ?? undefined,
    customFields: safeJson(row.custom_fields, []),
    customSections: safeJson(row.custom_sections, []),
  };
}

function mapTrack(row: any, projects: Project[]): TechnicalTrack {
  // Normalize legacy slug so old CMS rows still render under the new canonical track.
  const slug = (row.slug === 'ai-automation' ? 'product-engineering' : row.slug) as TrackSlug;
  const def = DEFAULT_TRACKS.find((t) => t.slug === slug);
  return {
    slug,
    title: row.title ?? def?.title ?? slug,
    shortTitle: row.short_title ?? def?.shortTitle ?? row.title ?? slug,
    tagline: row.tagline ?? def?.tagline ?? '',
    accentColor: (row.accent_color ?? def?.accentColor ?? 'teal') as TechnicalTrack['accentColor'],
    availabilityBadge: row.availability_badge ?? def?.availabilityBadge ?? '',
    heroHeadline: row.hero_headline ?? def?.heroHeadline ?? row.title ?? '',
    positioningSummary: row.positioning_summary ?? def?.positioningSummary ?? '',
    homeDescription: row.home_description ?? def?.homeDescription ?? '',
    services: safeJson(row.services, def?.services ?? []),
    certification: def?.certification,
    cvPath: row.cv_url ?? def?.cvPath ?? '',
    cvLabel: row.cv_label ?? def?.cvLabel ?? 'Download CV',
    skills: safeJson(row.skills, def?.skills ?? []),
    projects,
    customFields: safeJson(row.custom_fields, []),
    customSections: safeJson(row.custom_sections, []),
  };
}

/**
 * Short-lived server cache that also dedupes in-flight requests, so middleware's
 * getContentBundle() and page-level loaders share a single round of Supabase queries
 * on warm serverless instances. Expires quickly (30s) to keep CMS edits fresh.
 */
const MEMO_TTL_MS = 30_000;
const memoStore = new Map<string, { expires: number; promise: Promise<unknown> }>();

function memoized<T>(key: string, load: () => Promise<T>): Promise<T> {
  const now = Date.now();
  const hit = memoStore.get(key);
  if (hit && hit.expires > now) {
    return hit.promise as Promise<T>;
  }
  const promise = load().catch((err) => {
    memoStore.delete(key);
    throw err;
  });
  memoStore.set(key, { expires: now + MEMO_TTL_MS, promise });
  return promise;
}

export function getSiteSettings(): Promise<SiteSettings> {
  return memoized('site-settings', fetchSiteSettings);
}

async function fetchSiteSettings(): Promise<SiteSettings> {
  const supabase = getPublicSupabase();
  if (!supabase) return DEFAULT_SITE_SETTINGS;
  const { data, error } = await supabase.from('site_settings').select('*').limit(1).maybeSingle();
  if (error || !data) return DEFAULT_SITE_SETTINGS;
  return mapSiteSettings(data);
}

export function getClinicalProfile(): Promise<ClinicalProfile> {
  return memoized('clinical-profile', fetchClinicalProfile);
}

async function fetchClinicalProfile(): Promise<ClinicalProfile> {
  const supabase = getPublicSupabase();
  if (!supabase) return DEFAULT_PROFILE;
  const { data, error } = await supabase.from('clinical_profile').select('*').limit(1).maybeSingle();
  if (error || !data) return DEFAULT_PROFILE;
  return mapClinicalProfile(data);
}

export function getTracks(): Promise<TechnicalTrack[]> {
  return memoized('tracks', fetchTracks);
}

async function fetchTracks(): Promise<TechnicalTrack[]> {
  const supabase = getPublicSupabase();
  if (!supabase) return DEFAULT_TRACKS.filter((track) => track.slug === 'product-engineering');
  let { data: trackRows, error: trackErr } = await supabase
    .from('tracks')
    .select('*')
    .eq('slug', 'product-engineering')
    .order('sort_order', { ascending: true });
  // Migration fallback: accept legacy ai-automation slug if product-engineering row doesn't exist yet.
  if (trackErr || !trackRows || trackRows.length === 0) {
    const legacy = await supabase
      .from('tracks')
      .select('*')
      .eq('slug', 'ai-automation')
      .order('sort_order', { ascending: true });
    trackRows = legacy.data;
    trackErr = legacy.error;
  }
  if (trackErr || !trackRows || trackRows.length === 0) {
    return DEFAULT_TRACKS.filter((track) => track.slug === 'product-engineering');
  }

  let { data: projectRows, error: projErr } = await supabase
    .from('projects')
    .select('*')
    .eq('published', true)
    .eq('track_slug', 'product-engineering')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });
  // Migration fallback for projects still stored under legacy slug.
  if (!projErr && (!projectRows || projectRows.length === 0)) {
    const legacy = await supabase
      .from('projects')
      .select('*')
      .eq('published', true)
      .eq('track_slug', 'ai-automation')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });
    projectRows = legacy.data;
    projErr = legacy.error;
  }

  const projectsByTrack = new Map<string, Project[]>();
  if (!projErr && projectRows) {
    for (const row of projectRows) {
      const list = projectsByTrack.get(row.track_slug) ?? [];
      list.push(mapProject(row));
      projectsByTrack.set(row.track_slug, list);
    }
  }

  return trackRows.map((row: any) => mapTrack(row, projectsByTrack.get(row.slug) ?? []));
}

export async function getTrackBySlug(slug: string): Promise<TechnicalTrack | undefined> {
  const tracks = await getTracks();
  return tracks.find((t) => t.slug === slug);
}

export async function getProjectBySlug(trackSlug: string, projectSlug: string): Promise<{ track: TechnicalTrack; project: Project } | undefined> {
  const track = await getTrackBySlug(trackSlug);
  if (!track) return undefined;
  const project = track.projects.find(
    (p) => p.slug === projectSlug && p.published !== false && p.status !== 'coming-soon'
  );
  if (!project) return undefined;
  return { track, project };
}

function mapPost(row: any): BlogPost {
  const category: BlogCategory = row.category === 'clinical' ? 'clinical' : 'ai-automation';
  return {
    slug: row.slug,
    title: row.title ?? '',
    excerpt: row.excerpt ?? '',
    bodyMarkdown: row.body_markdown ?? '',
    category,
    coverImageUrl: row.cover_image_url ?? undefined,
    published: row.published ?? false,
    publishedAt: row.published_at ?? undefined,
    seoTitle: row.seo_title ?? undefined,
    seoDescription: row.seo_description ?? undefined,
    customFields: safeJson(row.custom_fields, []),
    customSections: safeJson(row.custom_sections, []),
  };
}

export async function getPosts(options?: { category?: BlogCategory; includeUnpublished?: boolean }): Promise<BlogPost[]> {
  const supabase = getPublicSupabase();
  const fallback = DEFAULT_POSTS
    .filter((p) => (options?.includeUnpublished ? true : p.published))
    .filter((p) => (options?.category ? p.category === options.category : true))
    .sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''));

  if (!supabase) return fallback;

  let query = supabase
    .from('posts')
    .select('*')
    .order('published_at', { ascending: false, nullsFirst: false })
    .order('created_at', { ascending: false });
  if (!options?.includeUnpublished) query = query.eq('published', true);
  if (options?.category) query = query.eq('category', options.category);

  const { data, error } = await query;
  if (error || !data) return fallback;

  // When Supabase is configured, its posts table is the source of truth.
  return data.map(mapPost);
}

export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const supabase = getPublicSupabase();
  if (!supabase) {
    return DEFAULT_POSTS.find((p) => p.slug === slug && p.published);
  }

  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .maybeSingle();

  if (error) return DEFAULT_POSTS.find((p) => p.slug === slug && p.published);
  return data ? mapPost(data) : undefined;
}

export async function getContentBundle(): Promise<ContentBundle> {
  const [site, profile, tracks] = await Promise.all([getSiteSettings(), getClinicalProfile(), getTracks()]);
  return { site, profile, tracks };
}

// Re-export defaults for admin forms / fallbacks
export { DEFAULT_SITE_SETTINGS, DEFAULT_PROFILE, DEFAULT_TRACKS, DEFAULT_POSTS };
