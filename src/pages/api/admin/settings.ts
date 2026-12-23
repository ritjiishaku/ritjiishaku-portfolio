import type { APIRoute } from 'astro';
import { getSupabaseAdmin } from '../../../lib/supabase';
import { jsonResponse, str } from '../../../lib/admin';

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
    updated_at: new Date().toISOString(),
  };

  // upsert single row by fixed key if exists, else insert
  const { data: existing } = await admin.from('site_settings').select('id').limit(1).maybeSingle();
  const result = existing
    ? await admin.from('site_settings').update(payload).eq('id', existing.id).select().single()
    : await admin.from('site_settings').insert(payload).select().single();

  if (result.error) return jsonResponse({ error: result.error.message }, 500);
  return jsonResponse({ ok: true, data: result.data });
};
