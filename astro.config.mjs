// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { copyFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// https://astro.build/config
export default defineConfig({
  site: 'https://mrsalih.top',
  output: 'static',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ar', 'fr', 'ja', 'bg', 'ru', 'es'],
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', ar: 'ar', fr: 'fr', ja: 'ja', bg: 'bg', ru: 'ru', es: 'es' },
      },
    }),
    {
      // Also publish the full URL list at /sitemap.xml (many people type that name into
      // Search Console; without it, the 404 page returns HTML and Google reports "Sitemap is HTML").
      name: 'sitemap-alias',
      hooks: {
        'astro:build:done': ({ dir }) => {
          const src = fileURLToPath(new URL('sitemap-0.xml', dir));
          const dst = fileURLToPath(new URL('sitemap.xml', dir));
          if (existsSync(src)) copyFileSync(src, dst);
        },
      },
    },
  ],
  markdown: {
    shikiConfig: { theme: 'github-dark-dimmed', wrap: true },
  },
});
