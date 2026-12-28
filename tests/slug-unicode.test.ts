import { describe, expect, it } from 'vitest';

import { slugify } from '../src/slug.js';

describe('slugify unicode', () => {
  it('keeps accented letters', () => {
    expect(slugify('Café')).toBe('café');
  });

  it('keeps non-Latin letters', () => {
    expect(slugify('日本語')).toBe('日本語');
  });
});
