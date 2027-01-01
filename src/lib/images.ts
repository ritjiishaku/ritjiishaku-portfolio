/**
 * Image URL helpers shared by public pages and admin previews.
 *
 * Google Drive "share" links (https://drive.google.com/file/d/<id>/view, /open?id=<id>)
 * return an HTML page, not image bytes. Convert them to Drive's embeddable thumbnail
 * endpoint so <img> tags can render them. Files must still be shared as
 * "Anyone with the link"; URL rewriting cannot bypass Drive permissions.
 */
export function extractGoogleDriveFileId(url: string): string | null {
  try {
    const u = new URL(url);
    const host = u.hostname.toLowerCase();
    if (host !== 'drive.google.com' && host !== 'docs.google.com' && host !== 'drive.usercontent.google.com') {
      return null;
    }

    const pathMatch = u.pathname.match(/\/(?:file\/)?d\/([a-zA-Z0-9_-]{10,})/);
    if (pathMatch) return pathMatch[1];

    const queryId = u.searchParams.get('id');
    if (queryId && /^[a-zA-Z0-9_-]{10,}$/.test(queryId)) return queryId;

    return null;
  } catch {
    return null;
  }
}

export function normalizeImageUrl(url: string | null | undefined): string {
  if (!url) return '';
  const trimmed = url.trim();
  if (!trimmed) return '';

  const driveId = extractGoogleDriveFileId(trimmed);
  if (driveId) {
    return `https://drive.google.com/thumbnail?id=${encodeURIComponent(driveId)}&sz=w1600`;
  }

  return trimmed;
}

export function normalizeGalleryUrls(urls?: string[] | null): string[] {
  if (!Array.isArray(urls)) return [];
  return urls.map((u) => normalizeImageUrl(u)).filter(Boolean);
}

/**
 * True for remote HTTPS URLs allowed by astro.config.mjs `image.remotePatterns`.
 * Astro's <Image> optimizes these through /_image; root-relative public/ paths
 * and other external URLs are rendered with a plain <img> instead.
 */
export function isRemoteOptimizableImageUrl(url: string): boolean {
  try {
    const u = new URL(url);
    if (u.protocol !== 'https:') return false;
    const host = u.hostname.toLowerCase();
    return (
      host === 'drive.google.com' ||
      host === 'lh3.googleusercontent.com' ||
      host.endsWith('.supabase.co')
    );
  } catch {
    return false;
  }
}
