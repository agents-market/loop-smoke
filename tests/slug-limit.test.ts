import { describe, expect, it } from 'vitest';

import { shortTitle } from '../src/slug.js';

describe('shortTitle length limit', () => {
  it('keeps a truncated title within max characters', () => {
    const result = shortTitle('abcdefghijklmnopqrstuvwxyz', 20);

    expect(result).toBe('abcdefghijklmnopqrs…');
    expect(result).toHaveLength(20);
  });

  it('returns an empty string when max is less than one', () => {
    expect(shortTitle('Hello', 0)).toBe('');
  });
});
