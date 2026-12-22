// @ts-check
import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';

/** Files outside _astro/ that the kept pages use. */
const STATIC = /^(site\.webmanifest|favicon.*\.(svg|ico)|icon-.*\.png|apple-touch-icon\.png)$/;

/**
 * Which built files the service worker keeps on install, as paths relative to
 * the site root: the home page, each instrument's own page, scripts, styles,
 * Latin fonts and icons. Song pages and social cards are left out.
 * @param {string[]} files
 */
export function coreFiles(files) {
  return files
    .filter((f) => /^([^/]+\/)?index\.html$/.test(f) || STATIC.test(f) || /^_astro\/.*(\.js|\.css|-latin-\d+-normal\..*\.woff2)$/.test(f))
    .map((f) => f.replace(/index\.html$/, ''))
    .sort();
}

/**
 * Writes dist/sw.js after the build. The version is a hash of the kept files
 * and the worker itself, so browsers only fetch a new copy when one changed.
 * @returns {import('astro').AstroIntegration}
 */
export default function offline() {
  return {
    name: 'offline',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const files = (await readdir(dir, { recursive: true })).map((f) => f.split('\\').join('/'));
        const core = coreFiles(files);
        const worker = await readFile(new URL('./sw.js', import.meta.url), 'utf8');
        const hash = createHash('sha256').update(worker);
        for (const path of core) hash.update(path).update(await readFile(new URL(path === '' || path.endsWith('/') ? `${path}index.html` : path, dir)));
        const out = worker
          .replace("'__VERSION__'", JSON.stringify(hash.digest('hex').slice(0, 12)))
          .replace("['__CORE__']", JSON.stringify(core));
        await writeFile(new URL('sw.js', dir), out);
        logger.info(`sw.js keeps ${core.length} files for offline use`);
      },
    },
  };
}
