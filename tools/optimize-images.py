#!/usr/bin/env python3
"""Create responsive WebP + JPEG fallbacks for a portfolio screenshot.

Usage:  python3 tools/optimize-images.py path/to/screenshot.png project-slug
Output: images/projects/<slug>-480.webp, -800.webp, -1200.webp and <slug>-1200.jpg
Requires: pip install pillow
Drop a better screenshot in, run the command, and every page that uses
images/projects/<slug>-*.webp picks it up with no HTML change (keep a 16:9-ish ratio).
"""
import sys
from pathlib import Path
from PIL import Image

if len(sys.argv) != 3:
    sys.exit(__doc__)
src, slug = Path(sys.argv[1]), sys.argv[2]
out = Path(__file__).resolve().parent.parent / "images" / "projects"
out.mkdir(parents=True, exist_ok=True)
im = Image.open(src).convert("RGB")
for w in (480, 800, 1200):
    h = round(im.height * w / im.width)
    r = im.resize((w, h), Image.LANCZOS)
    r.save(out / f"{slug}-{w}.webp", "WEBP", quality=78, method=6)
    print("wrote", f"{slug}-{w}.webp", f"{w}x{h}")
r = im.resize((1200, round(im.height * 1200 / im.width)), Image.LANCZOS)
r.save(out / f"{slug}-1200.jpg", "JPEG", quality=80, optimize=True, progressive=True)
print("wrote", f"{slug}-1200.jpg")
