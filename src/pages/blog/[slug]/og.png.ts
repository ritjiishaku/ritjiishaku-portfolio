import type { APIRoute } from 'astro';
import { ImageResponse } from '@vercel/og';
import { getPostBySlug } from '../../../lib/content';

export const prerender = false;

const el = (type: string, props: Record<string, any> = {}, ...children: any[]) => ({
  type,
  props: { ...props, children },
});

const formatDate = (value?: string) => {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

export const GET: APIRoute = async ({ params, site }) => {
  const post = await getPostBySlug(params.slug || '');
  const base = (site ?? new URL('https://www.ritjiishaku.com')).toString().replace(/\/$/, '');
  if (!post) return Response.redirect(`${base}/og/og-social-preview.png`, 302);

  const accent = post.category === 'clinical' ? '#2DD4BF' : '#A78BFA';
  const label = post.category === 'clinical' ? 'CLINICAL' : 'AI AUTOMATION';
  const title = post.title.length > 96 ? `${post.title.slice(0, 93)}...` : post.title;
  const excerpt = post.excerpt.length > 150 ? `${post.excerpt.slice(0, 147)}...` : post.excerpt;

  return new ImageResponse(
    el(
      'div',
      {
        style: {
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0A2540',
          backgroundImage: `radial-gradient(circle at 92% 8%, ${accent}33 0%, transparent 45%)`,
          padding: '64px 72px',
          fontFamily: 'sans-serif',
          color: '#FFFFFF',
        },
      },
      el(
        'div',
        { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' } },
        el('div', { style: { fontSize: '22px', fontWeight: 700, letterSpacing: '0.02em' } }, 'Ritji Ishaku'),
        el(
          'div',
          {
            style: {
              display: 'flex',
              alignItems: 'center',
              fontSize: '16px',
              fontWeight: 600,
              letterSpacing: '0.14em',
              color: accent,
              border: `1px solid ${accent}66`,
              borderRadius: '999px',
              padding: '8px 18px',
            },
          },
          label
        )
      ),
      el(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '1000px' } },
        el(
          'div',
          { style: { fontSize: '56px', fontWeight: 700, lineHeight: 1.14, letterSpacing: '-0.02em' } },
          title
        ),
        el(
          'div',
          { style: { fontSize: '24px', lineHeight: 1.5, color: '#CBD5E1' } },
          excerpt
        )
      ),
      el(
        'div',
        { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '18px', color: '#94A3B8' } },
        el('div', {}, 'ritjiishaku.com'),
        el('div', {}, formatDate(post.publishedAt))
      )
    ),
    { width: 1200, height: 630 }
  );
};
