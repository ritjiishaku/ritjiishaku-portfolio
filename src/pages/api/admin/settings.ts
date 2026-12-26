import type { APIRoute } from 'astro';
import { getSupabaseAdmin } from '../../../lib/supabase';
import { jsonResponse, str, parseJsonField, saveWithColumnRetry, skippedColumnsWarning } from '../../../lib/admin';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const admin = getSupabaseAdmin();
  if (!admin) return jsonResponse({ error: 'Supabase admin not configured' }, 500);

  const form = await request.formData();
  const payload = {
    name: str(form.get('name')),
    email: str(form.get('email')),
    linkedin_url: str(form.get('linkedin_url')),
    whatsapp_url: str(form.get('whatsapp_url')),
    whatsapp_display: str(form.get('whatsapp_display')),
    site_url: str(form.get('site_url')),
    og_image_url: str(form.get('og_image_url')),
    custom_fields: parseJsonField(form.get('custom_fields'), [], 'Custom fields'),
    custom_sections: parseJsonField(form.get('custom_sections'), [], 'Custom sections'),
    updated_at: new Date().toISOString(),
  };

  // upsert single row by fixed key if exists, else insert
  const { data: existing } = await admin.from('site_settings').select('id').limit(1).maybeSingle();
  const outcome = await saveWithColumnRetry('site_settings', payload, (attempt) =>
    existing
      ? admin.from('site_settings').update(attempt).eq('id', existing.id).select().single()
      : admin.from('site_settings').insert(attempt).select().single()
  );

  if ('error' in outcome) return jsonResponse({ error: outcome.error }, 500);
  const warning = skippedColumnsWarning(outcome.skippedColumns, 'site_settings');
  return jsonResponse({ ok: true, data: outcome.result.data, ...(warning ? { warning } : {}) });
};
