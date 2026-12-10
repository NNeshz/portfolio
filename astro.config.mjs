// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://nneshz.xyz',

  integrations: [sitemap()],

  // The whole stylesheet is small: inline it so it never blocks the first paint.
  build: {
    inlineStylesheets: 'always',
  },

  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
  },

  vite: {
    plugins: [tailwindcss()],
  },
});