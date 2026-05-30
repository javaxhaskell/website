/** DOM overlay cursor. Native cursor hidden; image drawn in CursorOverlay. */
export const CURSOR_IMG = "/cursors/web/cursor-sm.png";
export const CURSOR_IMG_2X = "/cursors/web/cursor-sm@2x.png";
export const CURSOR_SIZE = 20;
export const CURSOR_HOTSPOT = { x: 0, y: 0 } as const;

export const HIDE_NATIVE_CURSOR = "none";

export function getCursorImageSrc(): string {
  if (typeof window === "undefined") return CURSOR_IMG;
  return window.matchMedia("(-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi)").matches
    ? CURSOR_IMG_2X
    : CURSOR_IMG;
}
