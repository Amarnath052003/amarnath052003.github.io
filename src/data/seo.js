import { PROFILE } from './profile';

function getConfiguredSiteUrl() {
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL) {
      return String(import.meta.env.VITE_SITE_URL).replace(/\/+$/, '');
    }
  } catch {
    // Ignore in non-Vite environments
  }
  try {
    if (typeof process !== 'undefined' && process.env?.VITE_SITE_URL) {
      return String(process.env.VITE_SITE_URL).replace(/\/+$/, '');
    }
  } catch {
    // Ignore when process is unavailable
  }
  return 'https://pixelsbyamar.in';
}

export const SITE_CONFIG = {
  siteUrl: getConfiguredSiteUrl(),
  siteName: 'Amarnath Anbalagan',
  author: 'Amarnath Anbalagan',
  jobTitle: 'UI/UX Designer',
  language: 'en',
  locale: 'en_US',
  socials: PROFILE.socials.map((item) => item.url),
  defaultOgImage: {
    path: '/assets/branding/og-image.jpg',
    type: 'image/jpeg',
    width: 1200,
    height: 630,
    alt: 'Amarnath Anbalagan — UI/UX Designer & Portfolio',
  },
};

export const ROUTE_SEO = {
  '/': {
    path: '/',
    title: 'Amarnath Anbalagan — UI/UX Designer & Portfolio',
    description:
      'Explore the portfolio of Amarnath Anbalagan, a UI/UX designer creating thoughtful digital experiences through research, design and creative problem-solving.',
    socialDescription:
      'UI/UX designer crafting thoughtful digital experiences through research, design and creative problem-solving.',
    type: 'website',
    image: SITE_CONFIG.defaultOgImage,
    changefreq: 'monthly',
    priority: '1.0',
  },
  '/projects/e-filing': {
    path: '/projects/e-filing',
    title: 'e-Filing UX Audit & Redesign — Amarnath Anbalagan',
    description:
      'An independent UX audit and redesign exploring usability challenges and simplifying the e-Filing experience.',
    type: 'article',
    image: {
      path: '/assets/projects/e-filing/cover.webp',
      type: 'image/webp',
      width: 1920,
      height: 1131,
      alt: 'Income Tax e-Filing Portal UX Audit & Redesign cover preview',
    },
    keywords: ['UX Audit', 'User Research', 'UI Redesign', 'e-Filing'],
    changefreq: 'monthly',
    priority: '0.8',
  },
  '/projects/infera': {
    path: '/projects/infera',
    title: 'Infera — Automotive Infotainment UI Design',
    description:
      'An independent automotive infotainment design concept exploring intuitive interfaces for fuel, hybrid and electric vehicles.',
    type: 'article',
    image: {
      path: '/assets/projects/infera/cover.webp',
      type: 'image/webp',
      width: 1920,
      height: 1502,
      alt: 'Infera Smart Car Infotainment System cover preview',
    },
    keywords: ['Automotive UI', 'Interface Design', 'Infotainment UI'],
    changefreq: 'monthly',
    priority: '0.8',
  },
  '/projects/redbus': {
    path: '/projects/redbus',
    title: 'redBus Smartwatch UI Concept — Amarnath Anbalagan',
    description:
      'An independent smartwatch UI concept exploring convenient access to bus bookings, trip details and live tracking.',
    type: 'article',
    image: {
      path: '/assets/projects/redbus/cover.webp',
      type: 'image/webp',
      width: 1616,
      height: 1264,
      alt: 'redBus Watch UI smartwatch companion cover preview',
    },
    keywords: ['Wearable UI', 'Smartwatch UI', 'Interaction Design'],
    changefreq: 'monthly',
    priority: '0.8',
  },
};

export function resolveAbsoluteUrl(path, baseUrl = SITE_CONFIG.siteUrl) {
  const normalizedPath = path === '/' ? '/' : path.replace(/\/+$/, '');
  if (!baseUrl) return normalizedPath;
  return `${baseUrl.replace(/\/+$/, '')}${normalizedPath}`;
}

export function getRouteSEO(pathname) {
  const normalized = !pathname || pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return ROUTE_SEO[normalized] || ROUTE_SEO['/'];
}

export function buildStructuredData(pathname, baseUrl = SITE_CONFIG.siteUrl) {
  const route = getRouteSEO(pathname);
  const pageUrl = resolveAbsoluteUrl(route.path, baseUrl);
  const homeUrl = resolveAbsoluteUrl('/', baseUrl);
  const imageUrl = resolveAbsoluteUrl(route.image.path, baseUrl);

  const personSchema = {
    '@type': 'Person',
    name: SITE_CONFIG.author,
    jobTitle: SITE_CONFIG.jobTitle,
    sameAs: SITE_CONFIG.socials,
    ...(baseUrl ? { url: homeUrl } : {}),
  };

  if (route.path === '/') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          ...personSchema,
          '@id': baseUrl ? `${homeUrl}#person` : '#person',
        },
        {
          '@type': 'WebSite',
          '@id': baseUrl ? `${homeUrl}#website` : '#website',
          name: SITE_CONFIG.siteName,
          description: route.description,
          inLanguage: SITE_CONFIG.language,
          author: {
            '@id': baseUrl ? `${homeUrl}#person` : '#person',
          },
          ...(baseUrl ? { url: homeUrl } : {}),
        },
      ],
    };
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: route.title,
    headline: route.title,
    description: route.description,
    inLanguage: SITE_CONFIG.language,
    isAccessibleForFree: true,
    author: personSchema,
    image: imageUrl,
    ...(route.keywords ? { keywords: route.keywords.join(', ') } : {}),
    ...(baseUrl ? { url: pageUrl, mainEntityOfPage: pageUrl } : {}),
  };
}
