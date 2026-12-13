import { describe, expect, it } from 'vitest';

import { trimTitle } from '../src/title.js';
import { shortTitle } from '../src/slug.js';

describe('truncation stays within the cap', () => {
  it('trimTitle returns at most max characters', () => {
    expect(trimTitle('A very long title', 10)).toHaveLength(10);
  });

  it('shortTitle returns at most max characters', () => {
    expect(shortTitle('A very long title', 10)).toHaveLength(10);
  });

  it('a cap below one has room only for the empty string', () => {
    expect(trimTitle('A very long title', 0)).toBe('');
    expect(shortTitle('A very long title', 0)).toBe('');
    expect(trimTitle('A very long title', -1)).toBe('');
  });

  it('a cap of one is the ellipsis alone', () => {
    expect(trimTitle('A very long title', 1)).toBe('…');
    expect(shortTitle('A very long title', 1)).toBe('…');
  });
});
