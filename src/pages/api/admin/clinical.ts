import type { APIRoute } from 'astro';
import { getSupabaseAdmin } from '../../../lib/supabase';
import { jsonResponse, str, parseJsonField, parseStringArray } from '../../../lib/admin';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const admin = getSupabaseAdmin();
  if (!admin) return jsonResponse({ error: 'Supabase admin not configured' }, 500);

  const form = await request.formData();
  const testimonialQuote = str(form.get('testimonial_quote')).trim();
  const testimonialAuthor = str(form.get('testimonial_author')).trim();
  const testimonialRole = str(form.get('testimonial_role')).trim();
  const payload: Record<string, any> = {
    active_title: str(form.get('active_title')),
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
    snapshot_cards: parseJsonField(form.get('snapshot_cards'), []),
    education: parseJsonField(form.get('education'), []),
    clinical_experience: parseJsonField(form.get('clinical_experience'), []),
    featured_milestone: parseJsonField(form.get('featured_milestone'), {}),
    timeline: parseJsonField(form.get('timeline'), []),
    updated_at: new Date().toISOString(),
  };

  const { data: existing } = await admin.from('clinical_profile').select('id').limit(1).maybeSingle();
  const result = existing
    ? await admin.from('clinical_profile').update(payload).eq('id', existing.id).select().single()
    : await admin.from('clinical_profile').insert(payload).select().single();

  if (result.error) {
    const missingColumn = /Could not find the '([^']+)' column of 'clinical_profile' in the schema cache/i.exec(
      result.error.message
    );
    if (missingColumn) {
      return jsonResponse(
        {
          error: `Supabase is missing the "${missingColumn[1]}" column on clinical_profile. Run the ALTER TABLE statements in supabase/schema.sql (then NOTIFY pgrst, 'reload schema') and try again.`,
        },
        500
      );
    }
    return jsonResponse({ error: result.error.message }, 500);
  }
  return jsonResponse({ ok: true, data: result.data });
};
