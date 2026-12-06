// Generates /llms.txt (https://llmstxt.org): a plain-text summary of the site for AI assistants.
// Built from the same content as the pages, so it stays current.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { faq } from '../data/faq';
import { LINKEDIN_URL, MEDIUM_URL, UPWORK_URL, CLUTCH_URL } from '../config';

const SITE = 'https://piotrpozniak.com';

export const GET: APIRoute = async () => {
  const studies = (await getCollection('caseStudies', ({ data }) => !data.draft)).sort((a, b) => a.data.order - b.data.order);
  const articles = (await getCollection('articles', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  const profiles = [
    LINKEDIN_URL && `- [LinkedIn](${LINKEDIN_URL})`,
    UPWORK_URL && `- [Upwork profile](${UPWORK_URL}): 100% Job Success across 15 projects`,
    `- [Clutch reviews of The Beaverhead](${CLUTCH_URL}): 5.0 from 7 reviews, Piotr's former agency`,
    `- [Older articles on Medium](${MEDIUM_URL})`,
  ].filter(Boolean);

  const lines = [
    '# Piotr Pozniak',
    '',
    '> Fractional CTO for owner-led service businesses in events, entertainment and hospitality. Piotr finds where a business\'s operations leak money and time (invoices, staff payouts, lead follow-up, disconnected tools), then builds the automations and custom tools that stop it. Based in Crete, Greece; works remotely with clients across Europe, in English.',
    '',
    '## Key facts',
    '',
    '- 15+ years building business software, from airport ground-handling systems to VFX studio operations.',
    '- Founded and ran the software agency The Beaverhead in 2014; 9 in 10 of its clients came back with more work.',
    '- Clients in 7 countries: Poland, Greece, the UK, France, the US, Canada and Australia.',
    '- Co-founded display.church, a SaaS product that grew to 400 paying customers.',
    '- Current clients include Make Music Memories, Big Lazy Panda and the Municipality of Rethymno.',
    '',
    '## Services',
    '',
    '- Diagnostic call: free, 30 minutes; names the two or three biggest operational leaks.',
    '- Operations Leak Audit: 2 weeks, from €2,500; each leak valued in euros, with a 90-day roadmap.',
    '- Build sprint: 1–4 weeks, fixed scope and price; for example staff payouts, invoice tracking, a CRM, n8n automations.',
    '- Fractional CTO retainer: monthly; new modules, monitoring and a technology roadmap.',
    '',
    '## Pages',
    '',
    `- [Home](${SITE}/): services, approach and frequently asked questions`,
    `- [About](${SITE}/about/): background and way of working`,
    `- [Case studies](${SITE}/case-studies/)`,
    ...studies.map((s) => `- [${s.data.title}](${SITE}/case-studies/${s.id}/): ${s.data.client}. ${s.data.summary}`),
    ...(articles.length
      ? ['', '## Articles', '', ...articles.map((a) => `- [${a.data.title}](${SITE}/articles/${a.id}/): ${a.data.description}`)]
      : []),
    '',
    '## FAQ',
    '',
    ...faq.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    '## Optional',
    '',
    ...profiles,
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
