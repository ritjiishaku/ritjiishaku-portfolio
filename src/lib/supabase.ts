import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';
import type { AstroCookies } from 'astro';

const SUPABASE_URL = import.meta.env.PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;
const SUPABASE_SERVICE_ROLE_KEY = import.meta.env.SUPABASE_SERVICE_ROLE_KEY;
const ADMIN_USER_ID = '404dd4aa-b21d-4b05-bcbe-6d0fb75f327c';

export const ACCESS_TOKEN_COOKIE = 'sb-access-token';
export const REFRESH_TOKEN_COOKIE = 'sb-refresh-token';

const COOKIE_OPTS = {
  path: '/',
  httpOnly: true,
  secure: import.meta.env.PROD,
  sameSite: 'lax' as const,
};

export function hasSupabaseEnv(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

export function hasSupabaseAdminEnv(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY && SUPABASE_SERVICE_ROLE_KEY);
}

/** Public/anon client for reading published content. Returns null when env is not configured. */
export function getPublicSupabase(): SupabaseClient | null {
  if (!hasSupabaseEnv()) return null;
  return createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/**
 * Server-only admin client (service role). Use ONLY in server endpoints/libs.
 * Returns null when env is not configured.
 */
export function getSupabaseAdmin(): SupabaseClient | null {
  if (!hasSupabaseAdminEnv()) return null;
  return createClient(SUPABASE_URL!, SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** Create a server client bound to request cookies (anon key + user session). */
export function createSupabaseServerClient(cookies: AstroCookies): SupabaseClient | null {
  if (!hasSupabaseEnv()) return null;
  const client = createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const accessToken = cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  const refreshToken = cookies.get(REFRESH_TOKEN_COOKIE)?.value;
  if (accessToken && refreshToken) {
    // setSession is async; callers should use getAdminSession() which awaits it.
    // We expose tokens via cookies so getAdminSession can hydrate properly.
  }
  return client;
}

export function setAuthCookies(
  cookies: AstroCookies,
  tokens: { access_token: string; refresh_token: string; expires_in?: number }
) {
  const maxAge = typeof tokens.expires_in === 'number' ? tokens.expires_in : 60 * 60;
  cookies.set(ACCESS_TOKEN_COOKIE, tokens.access_token, { ...COOKIE_OPTS, maxAge });
  // refresh token gets a longer life (7 days)
  cookies.set(REFRESH_TOKEN_COOKIE, tokens.refresh_token, { ...COOKIE_OPTS, maxAge: 60 * 60 * 24 * 7 });
}

export function clearAuthCookies(cookies: AstroCookies) {
  cookies.delete(ACCESS_TOKEN_COOKIE, { path: '/' });
  cookies.delete(REFRESH_TOKEN_COOKIE, { path: '/' });
}

export interface AdminSession {
  user: User;
  accessToken: string;
}

export function isAdminUser(user: User): boolean {
  return user.id === ADMIN_USER_ID;
}

/**
 * Verifies the admin session from HTTP-only cookies.
 * Refreshes tokens when needed and rewrites cookies.
 */
export async function getAdminSession(cookies: AstroCookies): Promise<AdminSession | null> {
  if (!hasSupabaseEnv()) return null;
  const accessToken = cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  const refreshToken = cookies.get(REFRESH_TOKEN_COOKIE)?.value;
  if (!accessToken || !refreshToken) return null;

  const supabase = createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // Try the current access token first.
  const { data: userData, error: userError } = await supabase.auth.getUser(accessToken);
  if (!userError && userData.user) {
    if (!isAdminUser(userData.user)) {
      clearAuthCookies(cookies);
      return null;
    }
    return { user: userData.user, accessToken };
  }

  // Access token may be expired; attempt refresh.
  const { data: refreshed, error: refreshError } = await supabase.auth.refreshSession({
    refresh_token: refreshToken,
  });

  if (refreshError || !refreshed.session || !refreshed.user) {
    clearAuthCookies(cookies);
    return null;
  }

  if (!isAdminUser(refreshed.user)) {
    clearAuthCookies(cookies);
    return null;
  }

  setAuthCookies(cookies, {
    access_token: refreshed.session.access_token,
    refresh_token: refreshed.session.refresh_token,
    expires_in: refreshed.session.expires_in,
  });

  return { user: refreshed.user, accessToken: refreshed.session.access_token };
}
