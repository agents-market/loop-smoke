export function slugify(title: string): string {
  return title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
}

export function shortTitle(title: string, max = 20): string {
  if (title.length <= max) return title;
  if (max < 1) return '';
  return title.slice(0, max - 1) + '…';
}
