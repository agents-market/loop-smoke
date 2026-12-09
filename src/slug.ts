export function slugify(title: string): string {
  return title.toLowerCase().replace(/\s+/g, '-');
}

export function shortTitle(title: string, max = 20): string {
  if (max < 1) return '';
  return title.length <= max ? title : title.slice(0, max - 1) + '…';
}
