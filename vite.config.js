import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Fills %SITE_URL% in index.html (share-preview image, canonical link,
// structured data) with the site's public address. On Vercel the address is
// picked up automatically; set SITE_URL to override it, e.g. for a custom
// domain. When neither is available (local dev), the lines that need it are
// dropped so no broken links are published.
function siteUrl() {
  const raw = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || '';
  const url = raw ? (raw.startsWith('http') ? raw : `https://${raw}`).replace(/\/+$/, '') : '';

  return {
    name: 'site-url',
    transformIndexHtml: {
      enforce: 'pre',
      transform(html) {
        if (!url) return html.replace(/^.*%SITE_URL%.*\r?\n/gm, '');
        return html.replace(/%SITE_URL%/g, url);
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), siteUrl()],
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  server: {
    port: Number(process.env.PORT) || 3000,
  },
});
