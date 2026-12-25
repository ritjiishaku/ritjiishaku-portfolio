export function getWhatsAppUrl(baseUrl: string, message?: string): string {
  if (!message) return baseUrl;

  try {
    const url = new URL(baseUrl);
    url.searchParams.set('text', message);
    return url.toString();
  } catch {
    return baseUrl;
  }
}
