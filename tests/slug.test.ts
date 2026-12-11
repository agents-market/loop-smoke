import { describe, expect, it } from 'vitest';

import { shortTitle, slugify } from '../src/slug.js';

describe('slugify', () => {
  it('lowercases and joins words', () => {
    expect(slugify('Hello World')).toBe('hello-world');
  });
});

describe('shortTitle', () => {
  it('leaves a short title alone', () => {
    expect(shortTitle('Hi', 10)).toBe('Hi');
  });

  it('counts the ellipsis against the limit', () => {
    expect(shortTitle('abcdefghijklmnopqrstuvwxyz', 20)).toBe('abcdefghijklmnopqrs…');
  });

  it('returns nothing when the limit is below one', () => {
    expect(shortTitle('Hello', 0)).toBe('');
  });
});
