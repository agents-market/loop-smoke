export function slugify(title: string): string {
  return title.toLowerCase().replace(/\s+/g, '-');
}

export function shortTitle(title: string, max = 20): string {
  if (title.length <= max) return title;
  return max < 1 ? '' : title.slice(0, max - 1) + '…';
}
