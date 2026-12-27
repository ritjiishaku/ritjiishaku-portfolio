import { getSupabaseAdmin } from './supabase';
import { TECHNICAL_TRACKS } from '../data/portfolio';

export interface AdminTrackOption {
  slug: string;
  title: string;
  shortTitle: string;
}

/** Tracks available in the CMS. Only the unified Product Engineering / MVP track is offered in this portfolio. */
export async function getAdminTrackOptions(): Promise<AdminTrackOption[]> {
  const defaults = TECHNICAL_TRACKS.filter((t) => t.slug === 'product-engineering').map((t) => ({
    slug: t.slug as string,
    title: t.title,
    shortTitle: t.shortTitle,
  }));
  const admin = getSupabaseAdmin();
  if (!admin) return defaults;

  let { data, error } = await admin
    .from('tracks')
    .select('slug, title, short_title')
    .eq('slug', 'product-engineering')
    .order('sort_order', { ascending: true });
  // Migration fallback: accept legacy ai-automation row.
  if (error || !data?.length) {
    const legacy = await admin
      .from('tracks')
      .select('slug, title, short_title')
      .eq('slug', 'ai-automation')
      .order('sort_order', { ascending: true });
    data = legacy.data;
    error = legacy.error;
  }
  if (error || !data?.length) return defaults;

  const bySlug = new Map<string, AdminTrackOption>();
  for (const def of defaults) bySlug.set(def.slug, def);
  for (const row of data as any[]) {
    if (!row.slug) continue;
    const slug = row.slug === 'ai-automation' ? 'product-engineering' : row.slug;
    bySlug.set(slug, {
      slug,
      title: row.title || slug,
      shortTitle: row.short_title || row.title || slug,
    });
  }
  return [...bySlug.values()];
}
