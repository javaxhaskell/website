#!/usr/bin/env python3
"""Faithful .cur → PNG export. No art changes — nearest-neighbor 2x only."""
from PIL import Image
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CURSORS = ROOT / "public" / "cursors"
WEB = CURSORS / "web"


def read_cur(path: Path):
    data = path.read_bytes()
    count = struct.unpack("<H", data[4:6])[0]
    best = None
    for i in range(count):
        off = 6 + i * 16
        w, h = data[off], data[off + 1]
        width = 256 if w == 0 else w
        height = 256 if h == 0 else h
        hot_x, hot_y = data[off + 4], data[off + 5]
        size = struct.unpack("<I", data[off + 8 : off + 12])[0]
        img_off = struct.unpack("<I", data[off + 12 : off + 16])[0]
        area = width * height
        if best is None or area > best[0]:
            best = (area, width, height, hot_x, hot_y, img_off, size)
    _, width, height, hot_x, hot_y, img_off, size = best
    img_data = data[img_off : img_off + size]
    ico = (
        b"\x00\x00\x01\x00\x01\x00"
        + bytes([width if width < 256 else 0, height if height < 256 else 0, 0, 0, 1, 0, 32, 0])
        + struct.pack("<II", size, 22)
        + img_data
    )
    tmp = Path("/tmp/_wii_cur.ico")
    tmp.write_bytes(ico)
    im = Image.open(tmp).convert("RGBA")
    return im, hot_x, hot_y


def main():
    WEB.mkdir(parents=True, exist_ok=True)
    for cur_name, png_name in [
        ("Wii Cursor.cur", "default.png"),
        ("wii-pointer.cur", "pointer.png"),
        ("wii-open.cur", "open.png"),
        ("wii-grab.cur", "grab.png"),
    ]:
        cur = CURSORS / cur_name
        if not cur.exists():
            continue
        im, hx, hy = read_cur(cur)
        out = WEB / png_name
        im.save(out)
        for scale in (2, 4, 8, 16):
            im.resize((im.width * scale, im.height * scale), Image.NEAREST).save(
                WEB / png_name.replace(".png", f"@{scale}x.png")
            )
        print(f"{cur_name}: {im.size} hotspot=({hx},{hy})")


if __name__ == "__main__":
    main()
