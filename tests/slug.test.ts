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

  it('truncates a long title within the limit', () => {
    expect(shortTitle('abcdefghijklmnopqrstuvwxyz', 20)).toBe('abcdefghijklmnopqrs…');
    expect(shortTitle('abcdefghijklmnopqrstuvwxyz', 20)).toHaveLength(20);
  });

  it('returns an empty title for a non-positive limit', () => {
    expect(shortTitle('Hello', 0)).toBe('');
    expect(shortTitle('Hello', -1)).toBe('');
  });
});
