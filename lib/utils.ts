export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function isPlaceholderUrl(url: string): boolean {
  return url.includes("placeholder");
}

export function polarToPercent(
  cx: number,
  cy: number,
  radiusPct: number,
  angleDeg: number
): { left: string; top: string } {
  const rad = (angleDeg * Math.PI) / 180;
  const x = cx + radiusPct * Math.cos(rad);
  const y = cy + radiusPct * Math.sin(rad);
  return { left: `${x}%`, top: `${y}%` };
}
