interface SaveResultLike {
  data: any;
  error: { message: string } | null;
}

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

/** Parse a JSON textarea. Throws a user-facing error instead of silently wiping content. */
export function parseJsonField<T>(value: FormDataEntryValue | null, fallback: T, fieldName = 'JSON field'): T {
  if (value === null || value === undefined) return fallback;
  const str = String(value).trim();
  if (!str) return fallback;
  try {
    return JSON.parse(str) as T;
  } catch (e) {
    const detail = e instanceof Error ? e.message : 'Invalid JSON';
    throw new Error(`Invalid JSON in "${fieldName}" (${detail}). Nothing was saved — fix the JSON and try again.`);
  }
}

/** Parse a "one item per line" textarea (also accepts a JSON array of strings). */
export function parseStringArray(value: FormDataEntryValue | null): string[] {
  if (!value) return [];
  const str = String(value).trim();
  if (!str) return [];
  if (str.startsWith('[')) {
    try {
      const parsed = JSON.parse(str);
      if (Array.isArray(parsed)) return parsed.map((s) => String(s).trim()).filter(Boolean);
    } catch { /* fall through to line-based parsing */ }
  }
  // Never split on commas: copy frequently contains them (e.g. "RN, Registered Nurse").
  return str.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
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

/**
 * Save a payload without silently dropping any fields.
 *
 * Older Supabase schemas must be migrated (and PostgREST refreshed) before an admin
 * save can succeed. Retrying with missing columns removed would report a successful
 * save even though submitted content was not persisted.
 */
export async function saveWithColumnRetry<T extends SaveResultLike>(
  table: string,
  payload: Record<string, any>,
  run: (attempt: Record<string, any>) => PromiseLike<T>
): Promise<{ result: T; skippedColumns: string[] } | { error: string }> {
  const result = await run(payload);
  const missingColumnPattern = new RegExp(`Could not find the '([^']+)' column of '${table}' in the schema cache`, 'i');

  if (!result.error) return { result, skippedColumns: [] };

  const missingColumn = missingColumnPattern.exec(result.error.message);
  if (missingColumn) {
    return {
      error: `Save failed: the '${missingColumn[1]}' column is missing from ${table}. Run supabase/schema.sql, execute "NOTIFY pgrst, 'reload schema';", then retry. No fields were saved.`,
    };
  }

  return { error: result.error.message };
}

export function skippedColumnsWarning(skippedColumns: string[], table: string): string | undefined {
  if (!skippedColumns.length) return undefined;
  return `Saved, but these fields were NOT saved because their columns are missing from ${table} in Supabase: ${skippedColumns.join(', ')}. Run supabase/schema.sql, execute "NOTIFY pgrst, 'reload schema';", then save again to persist them.`;
}
