// @ts-check
import { execSync } from 'node:child_process';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import offline from './src/offline/integration.mjs';

// The last commit's date stands in for every page's lastmod: the site is built
// as a whole, so a page is never newer than the commit it was built from.
const lastmod = (() => {
  try {
    return execSync('git log -1 --format=%cI', { encoding: 'utf8' }).trim();
  } catch {
    return new Date().toISOString();
  }
})();

// Two deploy targets share this config. Vercel (which sets VERCEL=1 in its builds) serves the site at
// the root of https://digital-instruments.quentin.software/, the canonical host. GitHub Pages serves a
// copy at https://moshejs.github.io/digital-instruments/; its canonical, og:url, JSON-LD and llms.txt
// links all name the canonical host (canonicalUrl in src/lib/site.ts), and it has no sitemap of its own.
// SITE_URL overrides the canonical host and BASE_PATH the base.
const base = process.env.BASE_PATH || (process.env.VERCEL ? '/' : '/digital-instruments');

export default defineConfig({
  site: process.env.SITE_URL || 'https://digital-instruments.quentin.software',
  base,
  trailingSlash: 'always',
  integrations: [
    ...(base !== '/' ? [] : [
      sitemap({
        filter: (page) => !page.includes('/404'),
        serialize: (item) => ({ ...item, lastmod }),
      }),
    ]),
    offline(),
  ],
});
