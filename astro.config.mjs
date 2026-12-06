import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://piotrpozniak.com',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
