import type { APIRoute } from 'astro';
import { getPosts } from '../lib/content';

export const prerender = false;

const STATIC_URLS = [
  { path: '/', priority: '1.0' },
  { path: '/works/ux-ui', priority: '0.8' },
  { path: '/works/software-engineering', priority: '0.8' },
  { path: '/works/ai-automation', priority: '0.8' },
  { path: '/works/data-engineering', priority: '0.8' },
  { path: '/blog', priority: '0.7' },
  { path: '/blog/clinical', priority: '0.7' },
  { path: '/blog/ai-automation', priority: '0.7' },
];

export const GET: APIRoute = async ({ site }) => {
  const base = (site ?? new URL('https://www.ritjiishaku.com')).toString().replace(/\/$/, '');
  const posts = await getPosts();
  const entries = [
    ...STATIC_URLS,
    ...posts.map((post) => ({ path: `/blog/${post.slug}`, priority: '0.6' })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    ({ path, priority }) => `  <url>
    <loc>${base}${path}</loc>
    <priority>${priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
