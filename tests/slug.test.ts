import { describe, expect, it } from 'vitest';

import { shortTitle, slugify } from '../src/slug.js';

describe('slugify', () => {
  it('lowercases, joins words, and strips punctuation', () => {
    expect(slugify('Hello World')).toBe('hello-world');
    expect(slugify('Hello, World!')).toBe('hello-world');
    expect(slugify('C++ & Rust: a comparison!')).toBe('c-rust-a-comparison');
    expect(slugify('100% of the time?')).toBe('100-of-the-time');
  });
});

describe('shortTitle', () => {
  it('leaves a short title alone', () => {
    expect(shortTitle('Hi', 10)).toBe('Hi');
  });
});
