# Supplied cursor assets (Stefano Tinaglia pack)

**Do not redraw cursors in code.** Use these files only.

| File | Source |
|------|--------|
| `Wii Cursor.cur` | **Default pointer**, plain hand, no disc |
| `wii-pointer.cur` | Busy/loading variant, has disc, do not use as default |
| `web/default.png` | Faithful export from `Wii Cursor.cur` |
| `raw/*.cur` | Original `.cur` copies |

Hotspot values are read from `.cur` metadata in `lib/cursor.ts`.

To re-export PNGs after replacing files:

```bash
python3 scripts/export-cursors.py
```
