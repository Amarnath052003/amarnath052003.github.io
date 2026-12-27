import { useEffect } from 'react';
import {
  SITE_CONFIG,
  buildStructuredData,
  getRouteSEO,
  resolveAbsoluteUrl,
} from '../data/seo';

function upsertMeta(attributeName, attributeValue, content) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(
    `meta[${attributeName}="${attributeValue}"]`
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attributeName, attributeValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function isPreviewEnvironment() {
  if (typeof window === 'undefined') return false;
  if (import.meta.env?.VITE_NOINDEX === 'true') return true;
  const host = window.location.hostname;
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.endsWith('.local') ||
    host.includes('-git-')
  );
}

export function useDocumentSEO(pathname) {
  useEffect(() => {
    const seo = getRouteSEO(pathname);
    const socialDescription = seo.socialDescription || seo.description;
    const runtimeBaseUrl =
      SITE_CONFIG.siteUrl ||
      (typeof window !== 'undefined' ? window.location.origin : '');
    const canonicalUrl = resolveAbsoluteUrl(seo.path, runtimeBaseUrl);
    const ogImageUrl = resolveAbsoluteUrl(seo.image.path, runtimeBaseUrl);
    const robotsContent = isPreviewEnvironment()
      ? 'noindex, nofollow'
      : 'index, follow';

    document.documentElement.lang = SITE_CONFIG.language;
    document.title = seo.title;

    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'author', SITE_CONFIG.author);
    upsertMeta('name', 'robots', robotsContent);

    upsertLink('canonical', canonicalUrl);

    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', socialDescription);
    upsertMeta('property', 'og:image', ogImageUrl);
    upsertMeta('property', 'og:image:type', seo.image.type || 'image/jpeg');
    upsertMeta('property', 'og:image:width', String(seo.image.width));
    upsertMeta('property', 'og:image:height', String(seo.image.height));
    upsertMeta('property', 'og:image:alt', seo.image.alt);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:type', seo.type);
    upsertMeta('property', 'og:site_name', SITE_CONFIG.siteName);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', socialDescription);
    upsertMeta('name', 'twitter:image', ogImageUrl);
    upsertMeta('name', 'twitter:image:alt', seo.image.alt);

    const jsonLd = buildStructuredData(seo.path, runtimeBaseUrl);
    let scriptEl = document.getElementById('structured-data-jsonld');
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.type = 'application/ld+json';
      scriptEl.id = 'structured-data-jsonld';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(jsonLd);

    if (seo.path === '/projects/infera' && !document.getElementById('infera-rubik-font')) {
      const rubikLink = document.createElement('link');
      rubikLink.id = 'infera-rubik-font';
      rubikLink.rel = 'stylesheet';
      rubikLink.href =
        'https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;600&display=swap';
      document.head.appendChild(rubikLink);
    }
  }, [pathname]);
}
