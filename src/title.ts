export function trimTitle(title: string, max = 20): string {
  if (title.length <= max) return title;
  // Below one there is no room even for the ellipsis; `slice(0, -1)` would
  // cut from the end and return a string longer than the cap.
  if (max < 1) return '';
  return title.slice(0, max - 1) + '…';
}
