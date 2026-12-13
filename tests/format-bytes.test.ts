import { describe, expect, it } from 'vitest';

import { formatBytes } from '../src/format.js';

describe('formatBytes', () => {
  it('keeps bytes under a kibibyte', () => {
    expect(formatBytes(512)).toBe('512 B');
  });

  it('reports kibibytes', () => {
    expect(formatBytes(2048)).toBe('2.0 KB');
  });

  it('reports mebibytes', () => {
    expect(formatBytes(5 * 1024 * 1024)).toBe('5.0 MB');
  });

  it('reports gibibytes', () => {
    expect(formatBytes(2 * 1024 * 1024 * 1024)).toBe('2.0 GB');
  });
});
