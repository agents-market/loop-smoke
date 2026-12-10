import { describe, expect, it } from 'vitest';

import { shortTitle } from '../src/slug.js';

describe('shortTitle', () => {
  it('counts an emoji as one character', () => {
    expect(shortTitle('😀😀😀', 2)).toBe('😀😀…');
  });

  it('never splits a surrogate pair', () => {
    const cut = shortTitle('😀😀😀', 1);
    expect(cut).toBe('😀…');
    expect(cut).not.toMatch(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])/);
  });

  it('leaves a title of exactly max characters alone', () => {
    expect(shortTitle('😀😀', 2)).toBe('😀😀');
  });
});
