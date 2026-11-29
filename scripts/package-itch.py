#!/usr/bin/env python3
"""Build a minimal itch.io HTML5 ZIP from the current source tree."""
from pathlib import Path
import re
import sys
import zipfile

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else ROOT / "itch/templetoss-itch.zip"
files = ["index.html", "assets/apple-touch-icon.png", "assets/favicon-32.png"]
html = (ROOT / "index.html").read_text(encoding="utf-8")
html = re.sub(r"\s*<!--\s*<script id=\"vercel-analytics\"[^\n]*\n", "\n", html)
OUTPUT.parent.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(OUTPUT, "w", compression=zipfile.ZIP_DEFLATED) as archive:
    archive.writestr("index.html", html)
    for name in files[1:]:
        archive.write(ROOT / name, name)
print(OUTPUT)
