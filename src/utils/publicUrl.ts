/**
 * Resolves a public/ asset path against Vite's configured BASE_URL so assets load
 * reliably both at root ('/') and under subpath hosts like GitHub Pages ('/MSS-WEBSITE/').
 * Safe to import from Node.js server scripts where import.meta.env may be undefined.
 */
export function resolvePublicUrl(rawPath: string): string {
  if (!rawPath) return rawPath;
  if (/^(https?:|data:|blob:|mailto:|tel:|#)/i.test(rawPath)) {
    return rawPath;
  }

  let base = '/';
  try {
    const envBase = (import.meta as unknown as { env?: { BASE_URL?: string } })?.env?.BASE_URL;
    if (typeof envBase === 'string' && envBase.length > 0) {
      base = envBase;
    }
  } catch {
    base = '/';
  }

  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = rawPath.replace(/^\/+/, '');
  if (normalizedBase !== '/' && rawPath.startsWith(normalizedBase)) {
    return rawPath;
  }
  return `${normalizedBase}${cleanPath}`;
}
