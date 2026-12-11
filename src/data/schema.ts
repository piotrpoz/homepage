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
      jobTitle: 'AI and automation consultant and software engineer',
      url: SITE,
      description:
        'AI and automation consultant and software engineer based in Crete, Greece. Helps service businesses find where time and money are being wasted, then designs and builds the systems that fix it.',
      knowsAbout: [
        'AI automation',
        'Business process automation',
        'Payout and invoicing automation',
        'Custom CRM development',
        'n8n',
        'Software architecture',
        'Events and entertainment industry operations',
      ],
      address: { '@type': 'PostalAddress', addressRegion: 'Crete', addressCountry: 'GR' },
      ...(sameAs.length ? { sameAs } : {}),
    },
    {
      '@type': 'ProfessionalService',
      '@id': BUSINESS_ID,
      name: 'Piotr Pozniak — AI and automation consultant',
      url: SITE,
      description: SITE_DESCRIPTION,
      founder: { '@id': PERSON_ID },
      areaServed: [{ '@type': 'Country', name: 'Greece' }, { '@type': 'Place', name: 'Europe' }],
      address: { '@type': 'PostalAddress', addressRegion: 'Crete', addressCountry: 'GR' },
      knowsLanguage: ['en', 'pl'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Diagnostic call', description: 'Free 30-minute call: the two or three biggest problems in how the business runs.' }, price: '0', priceCurrency: 'EUR' },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI and automation check-up', description: 'Two weeks: a map of key processes, a prioritised list of fixes with estimated savings and costs, where AI helps and where it does not, and a 90-day plan.' }, priceSpecification: { '@type': 'PriceSpecification', minPrice: '2500', priceCurrency: 'EUR' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Automation build sprint', description: 'One problem solved in 1–4 weeks at a fixed price: the working system, its documentation and a video walkthrough for the team.' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Part-time CTO', description: 'Monthly: running and improving systems, technology decisions, roadmap and budget.' } },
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
