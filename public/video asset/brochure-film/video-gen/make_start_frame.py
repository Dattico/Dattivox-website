"""Put a transparent cutout on the brochure's violet gradient as a 1280x720 start frame.

Usage: python3 make_start_frame.py ../assets/woman-happy.webp start-happy.jpg [--grey]
--grey gives a flat grey studio instead (for the black-and-white "before" shots).
"""
import sys
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
grey = "--grey" in sys.argv
W, H = 1280, 720
bg = Image.new("RGB", (W, H))
px = bg.load()
stops = [(0xE6, 0xE6, 0xE6), (0xC8, 0xC8, 0xC8), (0xA8, 0xA8, 0xA8)] if grey else \
        [(0xD3, 0xC5, 0xF8), (0xA6, 0x8E, 0xEA), (0x6E, 0x4F, 0xCB)]
for y in range(H):
    for x in range(W):
        t = x / W * 0.65 + y / H * 0.35
        a, b, k = (stops[0], stops[1], t / 0.45) if t < 0.45 else (stops[1], stops[2], (t - 0.45) / 0.55)
        px[x, y] = tuple(int(a[i] + (b[i] - a[i]) * k) for i in range(3))
cut = Image.open(src).convert("RGBA")
h = int(H * 1.05)
cut = cut.resize((int(cut.width * h / cut.height), h), Image.LANCZOS)
bg.paste(cut, ((W - cut.width) // 2 + 120, int(H * 0.04)), cut)
bg.save(out, quality=92)
print(out, bg.size)
