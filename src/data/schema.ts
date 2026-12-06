// JSON-LD structured data shared across pages.
import { LINKEDIN_URL, MEDIUM_URL, UPWORK_URL, SITE_DESCRIPTION } from '../config';

const SITE = 'https://piotrpozniak.com';
export const PERSON_ID = `${SITE}/#person`;
export const BUSINESS_ID = `${SITE}/#business`;

const sameAs = [LINKEDIN_URL, MEDIUM_URL, UPWORK_URL].filter(Boolean);

export const siteGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Piotr Pozniak',
      jobTitle: 'Fractional CTO',
      url: SITE,
      description:
        'Software engineer and former agency founder who helps service businesses find where their operations leak money and time, and builds the automations and tools that stop it.',
      knowsAbout: [
        'Business process automation',
        'Finance operations',
        'Custom CRM development',
        'n8n',
        'Software architecture',
        'Events and entertainment industry operations',
        'Hospitality operations',
      ],
      address: { '@type': 'PostalAddress', addressRegion: 'Crete', addressCountry: 'GR' },
      ...(sameAs.length ? { sameAs } : {}),
    },
    {
      '@type': 'ProfessionalService',
      '@id': BUSINESS_ID,
      name: 'Piotr Pozniak — Fractional CTO',
      url: SITE,
      description: SITE_DESCRIPTION,
      founder: { '@id': PERSON_ID },
      areaServed: { '@type': 'Place', name: 'Europe' },
      address: { '@type': 'PostalAddress', addressRegion: 'Crete', addressCountry: 'GR' },
      knowsLanguage: ['en', 'pl'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Diagnostic call', description: 'Free 30-minute call to name the biggest operational leaks.' }, price: '0', priceCurrency: 'EUR' },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Operations Leak Audit', description: 'Two-week audit: each leak valued in euros, with a 90-day roadmap.' }, priceSpecification: { '@type': 'PriceSpecification', minPrice: '2500', priceCurrency: 'EUR' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Build sprint', description: 'One system built in 1–4 weeks at a fixed scope and price.' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Fractional CTO retainer', description: 'Monthly support: new modules, monitoring and a technology roadmap.' } },
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: SITE,
      name: 'Piotr Pozniak',
      publisher: { '@id': PERSON_ID },
      inLanguage: 'en',
    },
  ],
};
