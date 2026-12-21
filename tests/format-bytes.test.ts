import { describe, expect, it } from 'vitest';

import { formatBytes } from '../src/format.js';

describe('formatBytes', () => {
  it('keeps bytes under 1 KiB as bytes', () => {
    expect(formatBytes(512)).toBe('512 B');
  });

  it('scales through KB, MB, GB and TB', () => {
    expect(formatBytes(1024)).toBe('1.0 KB');
    expect(formatBytes(1024 * 1024)).toBe('1.0 MB');
    expect(formatBytes(1024 ** 3)).toBe('1.0 GB');
    expect(formatBytes(1024 ** 4)).toBe('1.0 TB');
  });
});
