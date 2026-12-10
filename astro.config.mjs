// @ts-check
import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// The production URL lives in portfolio.json with the rest of the content.
const { site } = JSON.parse(readFileSync(new URL('./portfolio.json', import.meta.url), 'utf8'));

// https://astro.build/config
export default defineConfig({
  site: site.url,

  integrations: [sitemap()],

  // The whole stylesheet is small: inline it so it never blocks the first paint.
  build: {
    inlineStylesheets: 'always',
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
