import type { APIRoute } from 'astro';
import { canonicalUrl } from '../lib/site';

// Generated so the sitemap URL follows the canonical host (see astro.config.mjs).
export const GET: APIRoute = ({ site }) => {
  const sitemap = canonicalUrl('sitemap-index.xml', site);
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
