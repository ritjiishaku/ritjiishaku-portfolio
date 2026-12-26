import { getSupabaseAdmin } from './supabase';
import { TECHNICAL_TRACKS } from '../data/portfolio';

export interface AdminTrackOption {
  slug: string;
  title: string;
  shortTitle: string;
}

/** Tracks available in the CMS: everything in Supabase plus the seeded defaults. */
export async function getAdminTrackOptions(): Promise<AdminTrackOption[]> {
  const defaults = TECHNICAL_TRACKS.map((t) => ({
    slug: t.slug as string,
    title: t.title,
    shortTitle: t.shortTitle,
  }));
  const admin = getSupabaseAdmin();
  if (!admin) return defaults;

  const { data, error } = await admin
    .from('tracks')
    .select('slug, title, short_title')
    .order('sort_order', { ascending: true });
  if (error || !data?.length) return defaults;

  const bySlug = new Map<string, AdminTrackOption>();
  for (const def of defaults) bySlug.set(def.slug, def);
  for (const row of data as any[]) {
    if (!row.slug) continue;
    bySlug.set(row.slug, {
      slug: row.slug,
      title: row.title || row.slug,
      shortTitle: row.short_title || row.title || row.slug,
    });
  }
  return [...bySlug.values()];
}
