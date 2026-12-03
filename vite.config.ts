import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', ['VITE_SITE_URL', 'VERCEL_PROJECT_PRODUCTION_URL']);
  const address = env.VITE_SITE_URL || env.VERCEL_PROJECT_PRODUCTION_URL;
  const site = address ? new URL(address.includes('://') ? address : `https://${address}`).origin : undefined;

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'catalog-social-urls',
        transformIndexHtml(html) {
          if (!site) return html;
          return {
            html: html.replaceAll('content="/og-image.jpg"', `content="${site}/og-image.jpg"`),
            tags: [
              { tag: 'link', attrs: { rel: 'canonical', href: site + '/' } },
              { tag: 'meta', attrs: { property: 'og:url', content: site + '/' } },
            ],
          };
        },
      },
    ],
    build: { outDir: 'dist', assetsInlineLimit: 4096 },
  };
});
