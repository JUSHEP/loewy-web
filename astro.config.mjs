// @ts-check
import { defineConfig } from 'astro/config';

// Dominio por confirmar. Cuando exista, ponlo en la variable SITE_URL de Vercel
// (por ejemplo https://www.tudominio.com) para activar URL canónicas y og:url.
const site = process.env.SITE_URL || undefined;

// PREVIEW=1 genera una versión autocontenida (CSS y fuentes incrustadas, enlaces .html)
// solo para la vista previa. En Vercel no se usa.
const preview = process.env.PREVIEW === '1';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  build: {
    format: preview ? 'file' : 'directory',
    inlineStylesheets: preview ? 'always' : 'auto',
  },
  vite: preview ? { build: { assetsInlineLimit: 10_000_000 } } : {},
});
