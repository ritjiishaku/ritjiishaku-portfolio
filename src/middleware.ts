import { defineMiddleware } from 'astro:middleware';
import { getAdminSession } from './lib/supabase';
import { getContentBundle } from './lib/content';

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;

  const isAdminPage = pathname.startsWith('/admin');
  const isAdminApi = pathname.startsWith('/api/admin');
  const isUploadApi = pathname === '/api/upload';
  const isLoginPage = pathname === '/admin/login' || pathname === '/admin/login/';
  const isAuthApi = pathname.startsWith('/api/auth/');

  // Allow login page and auth endpoints through
  if (isLoginPage || isAuthApi) {
    // If already logged in and visiting login page, redirect to dashboard
    if (isLoginPage) {
      const session = await getAdminSession(context.cookies);
      if (session) return context.redirect('/admin');
    }
    return next();
  }

  if (isAdminPage || isAdminApi || isUploadApi) {
    const session = await getAdminSession(context.cookies);
    if (!session) {
      if (isAdminApi || isUploadApi) {
        return new Response(JSON.stringify({ error: 'Unauthorized' }), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      return context.redirect('/admin/login');
    }
    context.locals.adminUser = session.user;
    return next();
  }

  // Skip CMS lookups for static assets, /_image, sitemap.xml, and og.png endpoints
  // so their own long-lived cache headers stay intact and server work is avoided.
  const isAssetPath = pathname.startsWith('/_') || /\.[a-zA-Z0-9]{2,5}$/.test(pathname);
  if (!isAssetPath) {
    context.locals.content = await getContentBundle();
  }
  const response = await next();
  // Short CDN cache for public HTML only; admin/auth/upload responses are never cached.
  if (
    !isAssetPath &&
    response.status === 200 &&
    response.headers.get('content-type')?.includes('text/html')
  ) {
    response.headers.set('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
  }
  return response;
});
