import type { APIRoute } from 'astro';
import { getPublicSupabase, hasSupabaseEnv, isAdminUser, setAuthCookies } from '../../../lib/supabase';

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  if (!hasSupabaseEnv()) {
    return redirect('/admin/login?error=Supabase+is+not+configured');
  }

  const form = await request.formData();
  const email = String(form.get('email') ?? '').trim();
  const password = String(form.get('password') ?? '');

  if (!email || !password) {
    return redirect('/admin/login?error=Email+and+password+are+required');
  }

  const supabase = getPublicSupabase();
  if (!supabase) return redirect('/admin/login?error=Supabase+is+not+configured');

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.session || !data.user) {
    return redirect('/admin/login?error=Invalid+email+or+password');
  }

  if (!isAdminUser(data.user)) {
    return redirect('/admin/login?error=Invalid+email+or+password');
  }

  setAuthCookies(cookies, {
    access_token: data.session.access_token,
    refresh_token: data.session.refresh_token,
    expires_in: data.session.expires_in,
  });

  return redirect('/admin');
};
