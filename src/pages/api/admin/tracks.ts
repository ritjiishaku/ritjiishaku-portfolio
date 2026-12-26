import type { APIRoute } from 'astro';
import { getSupabaseAdmin } from '../../../lib/supabase';
import { jsonResponse, str, parseStringArray, parseJsonField, saveWithColumnRetry, skippedColumnsWarning } from '../../../lib/admin';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const admin = getSupabaseAdmin();
  if (!admin) return jsonResponse({ error: 'Supabase admin not configured' }, 500);

  const form = await request.formData();
  const slug = str(form.get('slug'));
  if (!slug) return jsonResponse({ error: 'Track slug is required' }, 400);

  const payload: Record<string, any> = {
    slug,
    title: str(form.get('title')),
    short_title: str(form.get('short_title')),
    tagline: str(form.get('tagline')),
    accent_color: str(form.get('accent_color')) || 'teal',
    availability_badge: str(form.get('availability_badge')),
    hero_headline: str(form.get('hero_headline')),
    positioning_summary: str(form.get('positioning_summary')),
    home_description: str(form.get('home_description')),
    cv_url: str(form.get('cv_url')),
    cv_label: str(form.get('cv_label')),
    services: parseStringArray(form.get('services')),
    skills: parseStringArray(form.get('skills')),
    custom_fields: parseJsonField(form.get('custom_fields'), [], 'Custom fields'),
    custom_sections: parseJsonField(form.get('custom_sections'), [], 'Custom sections'),
    sort_order: Number(form.get('sort_order') || 0),
    updated_at: new Date().toISOString(),
  };

  const outcome = await saveWithColumnRetry('tracks', payload, (attempt) =>
    admin.from('tracks').upsert(attempt, { onConflict: 'slug' }).select().single()
  );

  if ('error' in outcome) return jsonResponse({ error: outcome.error }, 500);
  const warning = skippedColumnsWarning(outcome.skippedColumns, 'tracks');
  return jsonResponse({ ok: true, data: outcome.result.data, ...(warning ? { warning } : {}) });
};
