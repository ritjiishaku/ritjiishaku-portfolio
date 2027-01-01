import type { APIRoute } from 'astro';
import { ImageResponse } from '@vercel/og';
import { getProjectBySlug } from '../../../../lib/content';

export const prerender = false;

const el = (type: string, props: Record<string, any> = {}, ...children: any[]) => ({
  type,
  props: { ...props, children },
});

const ACCENT_HEX: Record<string, string> = {
  teal: '#2DD4BF',
  rose: '#FB7185',
};

export const GET: APIRoute = async ({ params, site }) => {
  const trackSlug = params.slug || '';
  const projectSlug = params.projectSlug || '';
  const result = await getProjectBySlug(trackSlug, projectSlug);
  const base = (site ?? new URL('https://www.ritjiishaku.com')).toString().replace(/\/$/, '');

  if (!result) return Response.redirect(`${base}/og/og-social-preview.png`, 302);

  const { track, project } = result;
  const accent = ACCENT_HEX[track.accentColor] ?? '#2DD4BF';
  const label = (project.category || 'CASE STUDY').toUpperCase();
  const title = project.title.length > 90 ? `${project.title.slice(0, 87)}...` : project.title;
  const summary = (project.summary || '').length > 150
    ? `${(project.summary || '').slice(0, 147)}...`
    : (project.summary || '');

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
        summary
          ? el(
              'div',
              { style: { fontSize: '24px', lineHeight: 1.5, color: '#CBD5E1' } },
              summary
            )
          : null
      ),
      el(
        'div',
        { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '18px', color: '#94A3B8' } },
        el('div', {}, track.shortTitle || track.title),
        el('div', {}, 'ritjiishaku.com')
      )
    ),
    { width: 1200, height: 630 }
  );
};
