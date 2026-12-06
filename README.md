# piotrpozniak.com

Static site built with [Astro](https://astro.build), deployed to Cloudflare Pages on every push.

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

## Cloudflare Pages settings

- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`
- Environment variable: `NODE_VERSION` = `22`
- Production branch: `main`; every other branch and pull request gets its own preview URL.

Turn on Cloudflare Web Analytics for the project in the Cloudflare dashboard; it sets no cookies.
