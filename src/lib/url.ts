// Enlaces internos. En producción (Vercel) usa rutas limpias: /servicios/.
// En la vista previa (PUBLIC_FILE_LINKS=1) usa archivos relativos: servicios.html.
const fileMode = import.meta.env.PUBLIC_FILE_LINKS === '1';
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path: string) {
  const [p, hash] = path.split('#');
  const h = hash ? `#${hash}` : '';
  if (fileMode) {
    if (p === '/' || p === '') return `index.html${h}`;
    return `${p.replace(/^\/|\/$/g, '')}.html${h}`;
  }
  return `${base}${p}${h}`;
}

export function isActive(current: string, path: string) {
  const clean = (s: string) => s.replace(/\.html$/, '').replace(/\/$/, '') || '/';
  return clean(current).endsWith(clean(path)) && path !== '/';
}

// Archivos de /public (fotos): relativos en la vista previa, absolutos en producción.
export function asset(p: string | null | undefined): string | null {
  if (!p) return null;
  if (/^(https?:|data:|\/)/.test(p)) return p;
  return fileMode ? p : `/${p}`;
}
