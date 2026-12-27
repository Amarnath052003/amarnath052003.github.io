import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import {
  ROUTE_SEO,
  SITE_CONFIG,
  buildStructuredData,
  resolveAbsoluteUrl,
} from './src/data/seo.js';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function replaceTag(html, regex, replacement) {
  return regex.test(html) ? html.replace(regex, replacement) : html;
}

function applyRouteMetadata(baseHtml, route, siteUrl, isNoIndex) {
  const canonicalUrl = resolveAbsoluteUrl(route.path, siteUrl);
  const ogImageUrl = resolveAbsoluteUrl(route.image.path, siteUrl);
  const socialDescription = route.socialDescription || route.description;
  const imageType = route.image.type || 'image/jpeg';
  const robotsValue = isNoIndex ? 'noindex, nofollow' : 'index, follow';
  const jsonLd = JSON.stringify(buildStructuredData(route.path, siteUrl));

  let html = baseHtml;
  html = replaceTag(
    html,
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtml(route.title)}</title>`
  );
  html = replaceTag(
    html,
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeHtml(route.description)}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+name="robots"[\s\S]*?\/>/,
    `<meta name="robots" content="${robotsValue}" />`
  );
  html = replaceTag(
    html,
    /<link\s+rel="canonical"[\s\S]*?\/>/,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeHtml(socialDescription)}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:image:type"[\s\S]*?\/>/,
    `<meta property="og:image:type" content="${imageType}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:image:width"[\s\S]*?\/>/,
    `<meta property="og:image:width" content="${route.image.width}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:image:height"[\s\S]*?\/>/,
    `<meta property="og:image:height" content="${route.image.height}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:image:alt"[\s\S]*?\/>/,
    `<meta property="og:image:alt" content="${escapeHtml(route.image.alt)}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:type"[\s\S]*?\/>/,
    `<meta property="og:type" content="${route.type}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeHtml(socialDescription)}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:image:alt"[\s\S]*?\/>/,
    `<meta name="twitter:image:alt" content="${escapeHtml(route.image.alt)}" />`
  );
  html = replaceTag(
    html,
    /<script\s+type="application\/ld\+json"\s+id="structured-data-jsonld">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" id="structured-data-jsonld">${jsonLd}</script>`
  );
  return html;
}

function seoStaticPlugin() {
  return {
    name: 'seo-static-metadata',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const indexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;

      const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');
      const siteUrl = (
        process.env.VITE_SITE_URL ||
        SITE_CONFIG.siteUrl ||
        ''
      ).replace(/\/+$/, '');
      const isNoIndex =
        process.env.VITE_NOINDEX === 'true' ||
        process.env.VERCEL_ENV === 'preview' ||
        process.env.CONTEXT === 'deploy-preview';

      // Update dist/index.html with resolved siteUrl / preview robots
      fs.writeFileSync(
        indexHtmlPath,
        applyRouteMetadata(baseHtml, ROUTE_SEO['/'], siteUrl, isNoIndex),
        'utf8'
      );

      // Generate route-specific static HTML shells for crawlers
      Object.values(ROUTE_SEO).forEach((route) => {
        if (route.path === '/') return;
        const routeDir = path.join(distDir, route.path.replace(/^\/+/, ''));
        fs.mkdirSync(routeDir, { recursive: true });
        fs.writeFileSync(
          path.join(routeDir, 'index.html'),
          applyRouteMetadata(baseHtml, route, siteUrl, isNoIndex),
          'utf8'
        );
      });

      // Generate sitemap.xml
      const today = new Date().toISOString().split('T')[0];
      const urlEntries = Object.values(ROUTE_SEO)
        .map((route) => {
          const loc = resolveAbsoluteUrl(route.path, siteUrl);
          return `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority}</priority>\n  </url>`;
        })
        .join('\n');
      const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;
      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

      // Generate robots.txt
      const robotsLines = isNoIndex
        ? ['User-agent: *', 'Disallow: /']
        : ['User-agent: *', 'Allow: /'];
      if (!isNoIndex && siteUrl) {
        robotsLines.push(`Sitemap: ${siteUrl}/sitemap.xml`);
      }
      fs.writeFileSync(
        path.join(distDir, 'robots.txt'),
        `${robotsLines.join('\n')}\n`,
        'utf8'
      );
      // Generate dist/.nojekyll and dist/404.html for GitHub Pages
      fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf8');
      fs.writeFileSync(
        path.join(distDir, '404.html'),
        applyRouteMetadata(baseHtml, ROUTE_SEO['/'], siteUrl, true),
        'utf8'
      );

      // Optional CNAME for GitHub Pages custom domain
      const customDomain = (process.env.VITE_CUSTOM_DOMAIN || '').trim();
      if (customDomain) {
        fs.writeFileSync(path.join(distDir, 'CNAME'), `${customDomain}\n`, 'utf8');
      }
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), seoStaticPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('node_modules/react-dom') ||
            id.includes('node_modules/react/') ||
            id.includes('node_modules/scheduler')
          ) {
            return 'react-vendor';
          }
          if (
            id.includes('node_modules/gsap') ||
            id.includes('node_modules/lenis')
          ) {
            return 'motion-vendor';
          }
          return undefined;
        },
      },
    },
  },
});
