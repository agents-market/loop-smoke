export function slugify(title: string): string {
  return title.toLowerCase().replace(/\s+/g, '-');
}

export function shortTitle(title: string, max = 20): string {
  const chars = Array.from(title);
  return chars.length <= max ? title : chars.slice(0, max).join('') + '…';
}
