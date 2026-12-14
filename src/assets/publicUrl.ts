/**
 * Resolve a file from `public/` against Vite's configured base path.
 * Works for local `/` and GitHub Pages `/winterheim/`.
 * Path segments are URI-encoded so non-ASCII filenames (e.g. Köchin.png) resolve.
 */
export function publicUrl(path: string): string {
  const normalized = path.replace(/^\/+/, '');
  const encoded = normalized
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
  return `${import.meta.env.BASE_URL}${encoded}`;
}
