import { describe, expect, it } from 'vitest';

import { slugify } from '../src/slug.js';

describe('slugify case', () => {
  it('shouts in lowercase', () => {
    expect(slugify('HELLO WORLD')).toBe('hello-world');
  });
});
