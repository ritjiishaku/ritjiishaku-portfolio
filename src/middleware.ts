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

  // Public pages: load CMS content once per request (falls back to local defaults).
  context.locals.content = await getContentBundle();
  return next();
});
