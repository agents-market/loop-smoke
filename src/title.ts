export function trimTitle(title: string, max = 20): string {
  return title.length <= max ? title : title.slice(0, max - 1) + '…';
}
