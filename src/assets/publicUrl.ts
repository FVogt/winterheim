/**
 * Resolve a file from `public/` against Vite's configured base path.
 * Works for local `/` and GitHub Pages `/winterheim/`.
 */
export function publicUrl(path: string): string {
  const normalized = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${normalized}`;
}
