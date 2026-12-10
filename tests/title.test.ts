import { describe, expect, it } from 'vitest';

import { trimTitle } from '../src/title.js';

describe('trimTitle', () => {
  it('leaves a short title alone', () => {
    expect(trimTitle('Hi', 10)).toBe('Hi');
  });

  it('cuts a long title', () => {
    expect(trimTitle('A very long title', 10)).toBe('A very lon…');
  });
});
