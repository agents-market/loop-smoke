import { describe, expect, it } from 'vitest';

import { formatBytes } from '../src/format.js';

describe('formatBytes', () => {
  it('scales to megabytes', () => {
    expect(formatBytes(5 * 1024 * 1024)).toBe('5.0 MB');
  });

  it('scales to gigabytes', () => {
    expect(formatBytes(2 * 1024 * 1024 * 1024)).toBe('2.0 GB');
  });
});
