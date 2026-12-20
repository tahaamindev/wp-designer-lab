#!/usr/bin/env python3
"""Update every absolute site URL (canonical, Open Graph, JSON-LD, sitemap, robots, form redirect).

Usage:  python3 tools/set-site-url.py https://www.yourdomain.pk/
Internal links and assets are relative, so they need no change.
The current base URL is read from sitemap.xml automatically.
"""
import re, sys
from pathlib import Path

if len(sys.argv) != 2 or not sys.argv[1].startswith("https://"):
    sys.exit(__doc__)
new = sys.argv[1].rstrip("/") + "/"
root = Path(__file__).resolve().parent.parent
first = re.search(r"<loc>(https://[^<]+?/)(?:[^/<]*)</loc>", (root / "sitemap.xml").read_text())
old = re.sub(r"^(https://[^/]+/(?:wp-designer-lab/)?).*$", r"\1", first.group(1)) if first else None
sm = (root / "sitemap.xml").read_text()
old = re.search(r"<loc>(https://[^<]*?/)</loc>", sm).group(1)  # the home URL entry
if old == new:
    sys.exit("Already set to " + new)
n = 0
for f in list(root.glob("*.html")) + [root / "sitemap.xml", root / "robots.txt"]:
    t = f.read_text(encoding="utf-8")
    if old in t:
        f.write_text(t.replace(old, new), encoding="utf-8"); n += 1
print(f"Replaced {old} -> {new} in {n} files.")
