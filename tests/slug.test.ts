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

  it('truncates to the requested length including the ellipsis', () => {
    const result = shortTitle('abcdefghijklmnopqrstuvwxyz', 20);
    expect(result).toHaveLength(20);
    expect(result.endsWith('…')).toBe(true);
  });
});
