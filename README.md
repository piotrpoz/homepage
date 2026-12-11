# piotrpozniak.com

Static site built with [Astro](https://astro.build), deployed to Cloudflare Workers on every push.

## Editing content

- **Case studies:** one Markdown file each in `src/content/case-studies/`. Set `draft: true` in the front matter to hide one, `featured: true` to show it in the large card on the homepage, `order` to sort.
- **Articles:** Markdown files in `src/content/articles/` with `title`, `description` and `date` in the front matter.
- **Homepage, About:** `src/pages/index.astro`, `src/pages/about.astro`.
- **Booking link, social links:** `src/config.ts`.
- **Redirects from the old site:** `public/_redirects`.

## Local development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Cloudflare Workers settings

The site is served as static assets by a Cloudflare Worker (`wrangler.jsonc`).

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Build variable: `NODE_VERSION` = `22`
- Production branch: `main`; preview builds are on for other branches and pull requests.
- The Worker's name in Cloudflare must match `"name"` in `wrangler.jsonc` (`homepage`).

Turn on Cloudflare Web Analytics in the Cloudflare dashboard; it sets no cookies.

## Search and AI visibility

- Structured data (JSON-LD): Person, ProfessionalService and WebSite on every page (`src/data/schema.ts`), FAQPage on the homepage (`src/data/faq.ts`), Article and BreadcrumbList on case studies, BlogPosting on articles.
- `/sitemap.xml` lists every public page and is generated at build time (`src/pages/sitemap.xml.ts`); new case studies and articles are added automatically. Submit `https://piotrpozniak.com/sitemap.xml` in Google Search Console once the domain points to the new site.
- `/llms.txt` is generated at build time from the same content (`src/pages/llms.txt.ts`).
- `public/robots.txt` allows search engines and AI crawlers. In Cloudflare, also check **Security → AI crawl control** so AI search crawlers are not blocked at the network level.
- Social share image: `public/og.png` (1200×630).
