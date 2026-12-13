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
});
