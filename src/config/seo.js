import { siteConfig } from './site.js';

// Intended production origin; domain purchase and launch are still pending.
export const siteOrigin = 'https://srijayabhoomiinfraanddevelopers.in';
export const socialImagePath = '/social/office.jpg';
export const seoPages = {
  '/': {
    title: 'Open Plots in Mancherial | Sri Jaya Bhoomi Infra and Developers',
    description: 'Explore residential open plots in the Mancherial area with Sri Jaya Bhoomi Infra and Developers. View venture layouts and contact our team for a site visit.',
  },
  '/about': {
    title: 'About Us | Sri Jaya Bhoomi Infra and Developers',
    description: 'Meet Sri Jaya Bhoomi Infra and Developers and learn how we help buyers explore Mancherial-area ventures, review layout plans, and arrange guided site visits.',
  },
  '/venture': {
    title: 'Our Ventures | Sri Jaya Bhoomi Infra and Developers',
    description: 'Explore Vihanga, Maruthi Township, and Suvignya Enclave. Review layout plans, plot details, and planned amenities across our Mancherial-area ventures.',
  },
  '/contact': {
    title: 'Contact & Site Visits | Sri Jaya Bhoomi Infra and Developers',
    description: 'Contact Sri Jaya Bhoomi Infra and Developers for plot enquiries and site visits. Find our phone, WhatsApp, and sales office at Mall of Mancherial.',
  },
};

export function getSeo(pathname) {
  const path = pathname.split(/[?#]/)[0].replace(/\/+$/, '').toLowerCase() || '/';
  const page = Object.hasOwn(seoPages, path) ? seoPages[path] : null;
  return page ? { ...page, canonical: siteOrigin + path, robots: 'index, follow, max-image-preview:large' }
    : { title: 'Page Not Found | Sri Jaya Bhoomi Infra and Developers', description: 'This page could not be found. Explore our ventures or contact Sri Jaya Bhoomi Infra and Developers.', robots: 'noindex, follow' };
}

export function structuredData(seo) {
  if (!seo.canonical) return null;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': siteOrigin + '/#organization',
        name: siteConfig.brand.fullName,
        url: siteOrigin + '/',
        description: siteConfig.brand.tagline,
        telephone: siteConfig.contact.phoneHref.replace('tel:', ''),
        email: siteConfig.contact.emailDisplay,
        address: siteConfig.contact.addressDisplay,
        sameAs: siteConfig.socialLinks.map(({ href }) => href),
      },
      {
        '@type': 'WebSite', '@id': siteOrigin + '/#website',
        url: siteOrigin + '/', name: siteConfig.brand.fullName,
        publisher: { '@id': siteOrigin + '/#organization' },
      },
      {
        '@type': seo.canonical.endsWith('/contact') ? 'ContactPage' : seo.canonical.endsWith('/about') ? 'AboutPage' : 'WebPage',
        '@id': seo.canonical + '#webpage', url: seo.canonical,
        name: seo.title, description: seo.description,
        isPartOf: { '@id': siteOrigin + '/#website' },
        about: { '@id': siteOrigin + '/#organization' },
      },
    ],
  };
}

const escapeHtml = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function renderSeo(pathname) {
  const seo = getSeo(pathname);
  const image = siteOrigin + socialImagePath;
  const meta = (key, value, property = false) => `<meta data-site-seo ${property ? 'property' : 'name'}="${key}" content="${escapeHtml(value)}" />`;
  const schema = structuredData(seo);
  return [
    `<title data-site-seo>${escapeHtml(seo.title)}</title>`,
    meta('description', seo.description), meta('robots', seo.robots),
    seo.canonical && `<link data-site-seo rel="canonical" href="${seo.canonical}" />`,
    meta('og:type', 'website', true), meta('og:site_name', siteConfig.brand.fullName, true),
    meta('og:locale', 'en_IN', true), meta('og:title', seo.title, true),
    meta('og:description', seo.description, true),
    seo.canonical && meta('og:url', seo.canonical, true),
    meta('og:image', image, true), meta('og:image:type', 'image/jpeg', true),
    meta('og:image:alt', 'Sri Jaya Bhoomi Infra and Developers office reception sign', true),
    meta('twitter:card', 'summary_large_image'), meta('twitter:title', seo.title),
    meta('twitter:description', seo.description), meta('twitter:image', image),
    meta('twitter:image:alt', 'Sri Jaya Bhoomi Infra and Developers office reception sign'),
    schema && `<script data-site-seo type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ');
}
