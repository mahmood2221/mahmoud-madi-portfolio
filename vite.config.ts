import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';

function seoConfigPlugin(siteUrlRaw?: string): Plugin {
  const siteUrl = siteUrlRaw ? siteUrlRaw.replace(/\/+$/, '') : '';

  return {
    name: 'seo-config-plugin',
    transformIndexHtml(html) {
      const ogImageUrl = siteUrl ? `${siteUrl}/og-image.png` : '/og-image.png';
      const urlTags = siteUrl
        ? [
            `<link rel="canonical" href="${siteUrl}/" />`,
            `<meta property="og:url" content="${siteUrl}/" />`,
            `<meta property="og:image" content="${ogImageUrl}" />`,
            `<meta name="twitter:image" content="${ogImageUrl}" />`,
          ].join('\n    ')
        : [
            `<meta property="og:image" content="${ogImageUrl}" />`,
            `<meta name="twitter:image" content="${ogImageUrl}" />`,
          ].join('\n    ');

      return html.replace('<!-- __SITE_URL_TAGS__ -->', urlTags);
    },
    closeBundle() {
      if (!siteUrl) return;
      const distDir = path.resolve(process.cwd(), 'dist');
      if (!fs.existsSync(distDir)) return;

      const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}/</loc>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`;

      fs.writeFileSync(path.join(distDir, 'robots.txt'), robots, 'utf-8');
      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf-8');
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), tailwindcss(), seoConfigPlugin(env.VITE_SITE_URL)],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
              return 'vendor';
            }
            if (id.includes('node_modules/framer-motion')) {
              return 'motion';
            }
            if (id.includes('node_modules/i18next') || id.includes('node_modules/react-i18next')) {
              return 'i18n';
            }
          },
        },
      },
    },
  };
});
