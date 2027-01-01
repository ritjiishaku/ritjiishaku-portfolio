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

const PROJECT_IMAGES_URL = /\/storage\/v1\/object\/public\/project-images\/([^?#]+)/;

function storagePathsFromProject(project: any): string[] {
  const urls = [
    project?.cover_image_url,
    ...(Array.isArray(project?.gallery_images) ? project.gallery_images : []),
  ].filter((u): u is string => typeof u === 'string');

  const paths = new Set<string>();
  for (const url of urls) {
    const match = url.match(PROJECT_IMAGES_URL);
    if (match) {
      try {
        paths.add(decodeURIComponent(match[1]));
      } catch {
        paths.add(match[1]);
      }
    }
  }
  return [...paths];
}

async function deleteProject(admin: NonNullable<ReturnType<typeof getSupabaseAdmin>>, id: string) {
  // Capture uploaded media paths before deleting the row.
  const { data: project } = await admin
    .from('projects')
    .select('cover_image_url, gallery_images')
    .eq('id', id)
    .maybeSingle();

  const { error } = await admin.from('projects').delete().eq('id', id);
  if (error) return error;

  const paths = storagePathsFromProject(project);
  if (paths.length) {
    // Best-effort cleanup: the DB row is already gone, so don't fail the request if storage complains.
    await admin.storage.from('project-images').remove(paths);
  }
  return null;
}

async function readPayload(request: Request) {
  const form = await request.formData();
  const title = str(form.get('title'));
  const track_slug = str(form.get('track_slug')) || 'product-engineering';
  const slug = str(form.get('slug')) || slugify(title);
  const testimonialQuote = str(form.get('testimonial_quote'));
  const testimonialAuthor = str(form.get('testimonial_author'));
  const testimonialRole = str(form.get('testimonial_role'));
  return {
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
}

export const POST: APIRoute = async ({ params, request }) => {
  const admin = getSupabaseAdmin();
  if (!admin) return jsonResponse({ error: 'Supabase admin not configured' }, 500);
  const id = params.id;
  if (!id) return jsonResponse({ error: 'Missing id' }, 400);

  const form = await request.clone().formData();
  const action = str(form.get('_action'));

  if (action === 'delete') {
    const error = await deleteProject(admin, id);
    if (error) return jsonResponse({ error: error.message }, 500);
    return jsonResponse({ ok: true });
  }

  if (action === 'toggle-publish') {
    const published = form.get('published') === 'true';
    const { data, error } = await admin.from('projects').update({ published, updated_at: new Date().toISOString() }).eq('id', id).select().single();
    if (error) return jsonResponse({ error: error.message }, 500);
    return jsonResponse({ ok: true, data });
  }

  const payload = await readPayload(request);
  if (!payload.title || !payload.track_slug) return jsonResponse({ error: 'Title and track are required' }, 400);

  const outcome = await saveWithColumnRetry('projects', payload, (attempt) =>
    admin.from('projects').update(attempt).eq('id', id).select().single()
  );
  if ('error' in outcome) return jsonResponse({ error: outcome.error }, 500);
  const warning = skippedColumnsWarning(outcome.skippedColumns, 'projects');
  return jsonResponse({ ok: true, data: outcome.result.data, ...(warning ? { warning } : {}) });
};

export const DELETE: APIRoute = async ({ params }) => {
  const admin = getSupabaseAdmin();
  if (!admin) return jsonResponse({ error: 'Supabase admin not configured' }, 500);
  const id = params.id;
  if (!id) return jsonResponse({ error: 'Missing id' }, 400);
  const error = await deleteProject(admin, id);
  if (error) return jsonResponse({ error: error.message }, 500);
  return jsonResponse({ ok: true });
};
