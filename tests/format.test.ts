import { describe, expect, it } from 'vitest';

import { slugify } from '../src/index.js';

describe('the page slug', () => {
  it('keeps the punctuation', () => {
    expect(slugify('Hello, World!')).toBe('hello,-world!');
  });
});
