import type { APIRoute } from 'astro';
import { getSupabaseAdmin } from '../../../../lib/supabase';
import {
  jsonResponse,
  str,
  optStr,
  parseStringArray,
  slugify,
  parseJsonField,
  saveWithColumnRetry,
  skippedColumnsWarning,
} from '../../../../lib/admin';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const admin = getSupabaseAdmin();
  if (!admin) return jsonResponse({ error: 'Supabase admin not configured' }, 500);

  const form = await request.formData();
  const title = str(form.get('title'));
  const track_slug = str(form.get('track_slug')) || 'product-engineering';
  if (!title) return jsonResponse({ error: 'Title is required' }, 400);

  const slug = str(form.get('slug')) || slugify(title);
  const testimonialQuote = str(form.get('testimonial_quote'));
  const testimonialAuthor = str(form.get('testimonial_author'));
  const testimonialRole = str(form.get('testimonial_role'));

  const payload: Record<string, any> = {
    track_slug,
    slug,
    title,
    summary: str(form.get('summary')),
    problem: str(form.get('problem')),
    solution: str(form.get('solution')),
    result: str(form.get('result')),
    role: optStr(form.get('role')),
    timeline: optStr(form.get('timeline')),
    category: optStr(form.get('category')),
    tags: parseStringArray(form.get('tags')),
    cover_image_url: optStr(form.get('cover_image_url')),
    gallery_images: parseStringArray(form.get('gallery_images')),
    video_url: optStr(form.get('video_url')),
    live_url: optStr(form.get('live_url')),
    github_url: optStr(form.get('github_url')),
    figma_url: optStr(form.get('figma_url')),
    external_case_study_url: optStr(form.get('external_case_study_url')),
    testimonial: testimonialQuote ? { quote: testimonialQuote, author: testimonialAuthor, role: testimonialRole || undefined } : null,
    published: form.get('published') === 'on' || form.get('published') === 'true',
    sort_order: Number(form.get('sort_order') || 0),
    status: optStr(form.get('status')),
    custom_fields: parseJsonField(form.get('custom_fields'), [], 'Custom fields'),
    custom_sections: parseJsonField(form.get('custom_sections'), [], 'Custom sections'),
    updated_at: new Date().toISOString(),
  };

  const outcome = await saveWithColumnRetry('projects', payload, (attempt) =>
    admin.from('projects').insert(attempt).select().single()
  );

  if ('error' in outcome) return jsonResponse({ error: outcome.error }, 500);
  const warning = skippedColumnsWarning(outcome.skippedColumns, 'projects');
  return jsonResponse({ ok: true, data: outcome.result.data, ...(warning ? { warning } : {}) });
};
