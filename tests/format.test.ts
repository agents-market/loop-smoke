import { describe, expect, it } from 'vitest';

import { formatBytes } from '../src/format.js';

describe('formatBytes', () => {
  it('picks a unit above kilobytes', () => {
    expect(formatBytes(2048)).toBe('2.0 KB');
    expect(formatBytes(5 * 1024 * 1024)).toBe('5.0 MB');
    expect(formatBytes(2 * 1024 * 1024 * 1024)).toBe('2.0 GB');
  });
});
