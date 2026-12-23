import type { APIRoute } from 'astro';
import { getSupabaseAdmin } from '../../lib/supabase';

export const prerender = false;

const ALLOWED_BUCKETS = new Set(['project-images', 'cv-files']);
const IMAGE_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);
const PDF_TYPES = new Set(['application/pdf']);
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_PDF_BYTES = 5 * 1024 * 1024;

function sanitizeFilename(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80) || 'file';
}

export const POST: APIRoute = async ({ request }) => {
  const admin = getSupabaseAdmin();
  if (!admin) {
    return new Response(JSON.stringify({ error: 'Supabase admin is not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid multipart form data' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const bucket = String(form.get('bucket') ?? '');
  const file = form.get('file');

  if (!ALLOWED_BUCKETS.has(bucket)) {
    return new Response(JSON.stringify({ error: 'Invalid bucket' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
  }
  if (!(file instanceof File) || file.size === 0) {
    return new Response(JSON.stringify({ error: 'No file provided' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
  }

  const isImageBucket = bucket === 'project-images';
  const allowedTypes = isImageBucket ? IMAGE_TYPES : PDF_TYPES;
  const maxBytes = isImageBucket ? MAX_IMAGE_BYTES : MAX_PDF_BYTES;

  if (!allowedTypes.has(file.type)) {
    return new Response(JSON.stringify({ error: `Invalid file type: ${file.type || 'unknown'}` }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  if (file.size > maxBytes) {
    return new Response(JSON.stringify({ error: `File too large (max ${maxBytes / (1024 * 1024)}MB)` }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const safeName = sanitizeFilename(file.name);
  const path = `${new Date().getFullYear()}/${crypto.randomUUID()}-${safeName}`;
  const bytes = new Uint8Array(await file.arrayBuffer());

  const { error: uploadError } = await admin.storage.from(bucket).upload(path, bytes, {
    contentType: file.type,
    upsert: false,
  });

  if (uploadError) {
    return new Response(JSON.stringify({ error: uploadError.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const { data: publicData } = admin.storage.from(bucket).getPublicUrl(path);
  return new Response(JSON.stringify({ url: publicData.publicUrl, path }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
