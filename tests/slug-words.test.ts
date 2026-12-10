import { describe, expect, it } from 'vitest';

import { slugify } from '../src/slug.js';

describe('slugify words', () => {
  it('collapses the spaces', () => {
    expect(slugify('Hello   World')).toBe('hello-world');
  });
});
