import { describe, expect, it } from 'vitest';
import { coreFiles } from '../src/offline/integration.mjs';

describe('offline copy', () => {
  it('keeps the home page, the instruments and what they load, and leaves the rest', () => {
    expect(coreFiles([
      '404.html', 'index.html', 'kalimba/index.html', 'kalimba/ode-to-joy/index.html', 'llms.txt', 'og/home.png', 'og/songs/kalimba--ode-to-joy.png',
      'site.webmanifest', 'favicon.svg', 'favicon-kalimba.svg', 'icon-192.png', 'sitemap-0.xml', '_astro/kalimba.B1.js', '_astro/base.C2.css',
      '_astro/ibm-plex-sans-latin-400-normal.D3.woff2', '_astro/ibm-plex-sans-latin-400-normal.D3.woff', '_astro/ibm-plex-sans-cyrillic-400-normal.E4.woff2',
    ])).toEqual([
      '', '_astro/base.C2.css', '_astro/ibm-plex-sans-latin-400-normal.D3.woff2', '_astro/kalimba.B1.js',
      'favicon-kalimba.svg', 'favicon.svg', 'icon-192.png', 'kalimba/', 'site.webmanifest',
    ]);
  });
});
