import type { APIRoute } from 'astro';
import { getSupabaseAdmin } from '../../../../lib/supabase';
import { jsonResponse, saveWithColumnRetry, skippedColumnsWarning } from '../../../../lib/admin';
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

  const outcome = await saveWithColumnRetry('posts', payload, (attempt) =>
    admin.from('posts').insert(attempt).select().single()
  );
  if ('error' in outcome) return jsonResponse({ error: outcome.error }, 500);
  const warning = skippedColumnsWarning(outcome.skippedColumns, 'posts');
  return jsonResponse({ ok: true, data: outcome.result.data, ...(warning ? { warning } : {}) });
};
