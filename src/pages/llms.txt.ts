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
    '> AI and automation consultant and software engineer based in Crete, Greece. Piotr helps service businesses that run on people and paperwork find where time and money are being wasted (staff and freelancer payouts, invoicing, enquiries, disconnected tools), then designs and builds the systems that fix it: proven, predictable software for anything that touches money, and AI where it saves real time. Works mainly remotely with clients across Greece and Europe, in English, and on site when needed.',
    '',
    '## Key facts',
    '',
    '- 15+ years building business software: CRMs, payout and invoicing automation, airport operations software and SaaS products.',
    '- One person from start to finish: diagnoses the problem, designs the fix and builds it himself.',
    '- Founded and ran the software agency The Beaverhead in 2014; hired and managed a team.',
    '- Clients in 7 countries: Poland, Greece, the UK, France, the US, Canada and Australia.',
    '- Co-founded display.church, a SaaS product that grew to 400 paying customers.',
    '- Current clients include Make Music Memories, Big Lazy Panda and the Municipality of Rethymno.',
    '- Every change he delivers comes with a video walkthrough for the client\'s staff.',
    '',
    '## Services',
    '',
    '- Diagnostic call: free, 30 minutes; the two or three biggest problems in how the business runs.',
    '- AI and automation check-up: 2 weeks, from €2,500; a map of key processes, a prioritised list of fixes with estimated savings and costs, where AI helps and where it does not, and a 90-day plan.',
    '- Automation build sprint: 1–4 weeks, fixed price; for example staff and freelancer payouts, invoice tracking, AI that sorts and answers enquiries. Delivered with documentation and a video walkthrough.',
    '- Part-time CTO: monthly; running and improving systems, technology decisions, roadmap and budget.',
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
