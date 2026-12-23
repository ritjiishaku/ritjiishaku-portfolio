export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export function parseJsonField<T>(value: FormDataEntryValue | null, fallback: T): T {
  if (value === null || value === undefined) return fallback;
  const str = String(value).trim();
  if (!str) return fallback;
  try {
    return JSON.parse(str) as T;
  } catch {
    return fallback;
  }
}

export function parseStringArray(value: FormDataEntryValue | null): string[] {
  if (!value) return [];
  const str = String(value).trim();
  if (!str) return [];
  // allow JSON array or newline/comma separated
  if (str.startsWith('[')) {
    try {
      const parsed = JSON.parse(str);
      if (Array.isArray(parsed)) return parsed.map((s) => String(s).trim()).filter(Boolean);
    } catch { /* fall through */ }
  }
  return str.split(/\r?\n|,/).map((s) => s.trim()).filter(Boolean);
}

export function str(value: FormDataEntryValue | null): string {
  if (value === null || value === undefined) return '';
  return String(value).trim();
}

export function optStr(value: FormDataEntryValue | null): string | null {
  const s = str(value);
  return s === '' ? null : s;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}
