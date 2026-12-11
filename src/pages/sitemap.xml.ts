// Generates /sitemap.xml for Google and other search engines.
// Lists every public page; case studies and articles are added automatically.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const SITE = 'https://piotrpozniak.com';

export const GET: APIRoute = async () => {
  const studies = await getCollection('caseStudies', ({ data }) => !data.draft);
  const articles = await getCollection('articles', ({ data }) => !data.draft);

  const pages: { path: string; lastmod?: Date }[] = [
    { path: '/' },
    { path: '/about/' },
    { path: '/case-studies/' },
    ...studies.map((s) => ({ path: `/case-studies/${s.id}/` })),
    { path: '/articles/' },
    ...articles.map((a) => ({ path: `/articles/${a.id}/`, lastmod: a.data.date })),
  ];

  const urls = pages
    .map(({ path, lastmod }) => {
      const mod = lastmod ? `\n    <lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod>` : '';
      return `  <url>\n    <loc>${SITE}${path}</loc>${mod}\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
