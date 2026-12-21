import { describe, expect, it } from 'vitest';
import { canonicalUrl } from '../src/lib/site';

const HOST = 'https://digital-instruments.quentin.software';

describe('canonicalUrl', () => {
  it('drops the GitHub Pages base, so the copy names the original', () => {
    expect(canonicalUrl('/digital-instruments/harp/', HOST, '/digital-instruments')).toBe(`${HOST}/harp/`);
    expect(canonicalUrl('/digital-instruments/', HOST, '/digital-instruments')).toBe(`${HOST}/`);
    expect(canonicalUrl('/digital-instruments', HOST, '/digital-instruments')).toBe(`${HOST}/`);
  });

  it('leaves root-relative and similar-looking paths alone', () => {
    expect(canonicalUrl('og/harp.png', HOST, '/digital-instruments')).toBe(`${HOST}/og/harp.png`);
    expect(canonicalUrl('/digital-instruments-2/', HOST, '/digital-instruments')).toBe(`${HOST}/digital-instruments-2/`);
    expect(canonicalUrl('/harp/', HOST, '')).toBe(`${HOST}/harp/`);
  });
});
