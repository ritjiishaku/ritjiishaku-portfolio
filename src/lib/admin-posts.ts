import { str, optStr, slugify, parseJsonField } from './admin';

interface ExistingPost {
  published_at?: string | null;
}

export async function readPostPayload(request: Request, existing?: ExistingPost | null) {
  const form = await request.formData();
  const title = str(form.get('title'));
  const category = str(form.get('category'));
  if (category !== 'clinical' && category !== 'ai-automation') {
    throw new Error('Category must be clinical or ai-automation');
  }
  const slug = str(form.get('slug')) || slugify(title);
  const published = form.get('published') === 'on' || form.get('published') === 'true';
  const rawDate = str(form.get('published_at'));
  let publishedAt: string | null = existing?.published_at ?? null;
  if (rawDate) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(rawDate)) throw new Error('Invalid published date');
    const parsed = new Date(`${rawDate}T00:00:00Z`);
    if (Number.isNaN(parsed.getTime())) throw new Error('Invalid published date');
    publishedAt = parsed.toISOString();
  } else if (published && !publishedAt) {
    publishedAt = new Date().toISOString();
  }
  return {
    slug,
    title,
    category,
    excerpt: str(form.get('excerpt')),
    body_markdown: str(form.get('body_markdown')),
    cover_image_url: optStr(form.get('cover_image_url')),
    published,
    published_at: publishedAt,
    seo_title: optStr(form.get('seo_title')),
    seo_description: optStr(form.get('seo_description')),
    custom_fields: parseJsonField(form.get('custom_fields'), [], 'Custom fields'),
    custom_sections: parseJsonField(form.get('custom_sections'), [], 'Custom sections'),
    updated_at: new Date().toISOString(),
  };
}
