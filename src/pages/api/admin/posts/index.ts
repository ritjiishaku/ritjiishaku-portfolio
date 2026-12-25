import type { APIRoute } from 'astro';
import { getSupabaseAdmin } from '../../../../lib/supabase';
import { jsonResponse } from '../../../../lib/admin';
import { readPostPayload } from '../../../../lib/admin-posts';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const admin = getSupabaseAdmin();
  if (!admin) return jsonResponse({ error: 'Supabase admin not configured' }, 500);

  let payload: Awaited<ReturnType<typeof readPostPayload>>;
  try {
    payload = await readPostPayload(request);
  } catch (e) {
    return jsonResponse({ error: e instanceof Error ? e.message : 'Invalid payload' }, 400);
  }

  if (!payload.title || !payload.slug) return jsonResponse({ error: 'Title is required' }, 400);

  const { data, error } = await admin.from('posts').insert(payload).select().single();
  if (error) return jsonResponse({ error: error.message }, 500);
  return jsonResponse({ ok: true, data });
};
