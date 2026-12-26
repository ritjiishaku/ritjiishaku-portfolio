import type { APIRoute } from 'astro';
import { getSupabaseAdmin } from '../../../../lib/supabase';
import { jsonResponse, str, saveWithColumnRetry, skippedColumnsWarning } from '../../../../lib/admin';
import { readPostPayload } from '../../../../lib/admin-posts';

export const prerender = false;

export const POST: APIRoute = async ({ params, request }) => {
  const admin = getSupabaseAdmin();
  if (!admin) return jsonResponse({ error: 'Supabase admin not configured' }, 500);
  const id = params.id;
  if (!id) return jsonResponse({ error: 'Missing id' }, 400);

  const form = await request.clone().formData();
  const action = str(form.get('_action'));

  if (action === 'delete') {
    const { error } = await admin.from('posts').delete().eq('id', id);
    if (error) return jsonResponse({ error: error.message }, 500);
    return jsonResponse({ ok: true });
  }

  if (action === 'toggle-publish') {
    const published = form.get('published') === 'true';
    const { data: existing } = await admin.from('posts').select('published_at').eq('id', id).maybeSingle();
    const publishedAt = existing?.published_at ?? (published ? new Date().toISOString() : null);
    const { error } = await admin
      .from('posts')
      .update({ published, published_at: publishedAt, updated_at: new Date().toISOString() })
      .eq('id', id);
    if (error) return jsonResponse({ error: error.message }, 500);
    return jsonResponse({ ok: true });
  }

  const { data: existing } = await admin.from('posts').select('published_at').eq('id', id).maybeSingle();

  let payload: Awaited<ReturnType<typeof readPostPayload>>;
  try {
    payload = await readPostPayload(request, existing);
  } catch (e) {
    return jsonResponse({ error: e instanceof Error ? e.message : 'Invalid payload' }, 400);
  }
  if (!payload.title || !payload.slug) return jsonResponse({ error: 'Title is required' }, 400);

  const outcome = await saveWithColumnRetry('posts', payload, (attempt) =>
    admin.from('posts').update(attempt).eq('id', id).select().single()
  );
  if ('error' in outcome) return jsonResponse({ error: outcome.error }, 500);
  const warning = skippedColumnsWarning(outcome.skippedColumns, 'posts');
  return jsonResponse({ ok: true, data: outcome.result.data, ...(warning ? { warning } : {}) });
};

export const DELETE: APIRoute = async ({ params }) => {
  const admin = getSupabaseAdmin();
  if (!admin) return jsonResponse({ error: 'Supabase admin not configured' }, 500);
  const id = params.id;
  if (!id) return jsonResponse({ error: 'Missing id' }, 400);
  const { error } = await admin.from('posts').delete().eq('id', id);
  if (error) return jsonResponse({ error: error.message }, 500);
  return jsonResponse({ ok: true });
};
