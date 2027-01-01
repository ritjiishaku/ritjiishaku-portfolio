import type { APIRoute } from 'astro';
import { getSupabaseAdmin } from '../../../lib/supabase';
import {
  jsonResponse,
  str,
  parseJsonField,
  parseStringArray,
  saveWithColumnRetry,
  skippedColumnsWarning,
} from '../../../lib/admin';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const admin = getSupabaseAdmin();
  if (!admin) return jsonResponse({ error: 'Supabase admin not configured' }, 500);

  const form = await request.formData();
  const testimonialQuote = str(form.get('testimonial_quote')).trim();
  const testimonialAuthor = str(form.get('testimonial_author')).trim();
  const testimonialRole = str(form.get('testimonial_role')).trim();

  let payload: Record<string, any>;
  try {
    payload = {
      active_title: str(form.get('active_title')),
      role_label: str(form.get('active_title')),
      headline: str(form.get('headline')),
      headline_accent: str(form.get('headline_accent')),
      subheadline: str(form.get('subheadline')),
      eyebrow: str(form.get('eyebrow')),
      availability_badge: str(form.get('availability_badge')),
      cv_url: str(form.get('cv_url')),
      cv_label: str(form.get('cv_label')),
      headshot_url: str(form.get('headshot_url')).trim() || null,
      testimonial: testimonialQuote
        ? {
            quote: testimonialQuote,
            ...(testimonialAuthor ? { author: testimonialAuthor } : {}),
            ...(testimonialRole ? { role: testimonialRole } : {}),
          }
        : null,
      meta_title: str(form.get('meta_title')),
      meta_description: str(form.get('meta_description')),
      timeline_heading: str(form.get('timeline_heading')),
      timeline_subtext: str(form.get('timeline_subtext')),
      beyond_clinical_intro: str(form.get('beyond_clinical_intro')),
      verification_bullets: parseStringArray(form.get('verification_bullets')),
      snapshot_cards: parseJsonField(form.get('snapshot_cards'), [], 'Snapshot cards'),
      education: parseJsonField(form.get('education'), [], 'Education & credentials'),
      clinical_experience: parseJsonField(form.get('clinical_experience'), [], 'Clinical experience'),
      featured_milestone: parseJsonField(form.get('featured_milestone'), {}, 'Featured milestone'),
      timeline: parseJsonField(form.get('timeline'), [], 'Timeline'),
      custom_fields: parseJsonField(form.get('custom_fields'), [], 'Custom fields'),
      custom_sections: parseJsonField(form.get('custom_sections'), [], 'Custom sections'),
      updated_at: new Date().toISOString(),
    };
  } catch (e) {
    return jsonResponse({ error: e instanceof Error ? e.message : 'Invalid form data' }, 400);
  }

  // Try the full payload first; only drop columns PostgREST explicitly reports as missing.
  // This avoids skipping valid columns when the schema cache is stale, and reports
  // any fields that genuinely cannot be persisted.
  const { data: existing } = await admin.from('clinical_profile').select('id').limit(1).maybeSingle();
  const outcome = await saveWithColumnRetry('clinical_profile', payload, (attempt) =>
    existing
      ? admin.from('clinical_profile').update(attempt).eq('id', existing.id).select().single()
      : admin.from('clinical_profile').insert(attempt).select().single()
  );

  if ('error' in outcome) return jsonResponse({ error: outcome.error }, 500);
  return jsonResponse({
    ok: true,
    data: outcome.result.data,
    ...(skippedColumnsWarning(outcome.skippedColumns, 'clinical_profile')
      ? { warning: skippedColumnsWarning(outcome.skippedColumns, 'clinical_profile') }
      : {}),
  });
};
