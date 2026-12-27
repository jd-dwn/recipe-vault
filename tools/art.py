"""Renders tools/art-src.js to art/*.webp. Needs playwright and Pillow. Usage: python3 tools/art.py [name ...]"""
import io, pathlib, sys
from PIL import Image
from playwright.sync_api import sync_playwright
root = pathlib.Path(__file__).resolve().parent.parent
with sync_playwright() as p:
    pg = p.chromium.launch().new_page(viewport={"width": 320, "height": 200}, device_scale_factor=2.5)
    pg.set_content('<body style="margin:0;background:transparent"></body>')
    pg.add_script_tag(path=str(root / "tools/art-src.js"))
    for n in sys.argv[1:] or pg.evaluate("Object.keys(DRAW)"):
        pg.evaluate("n => { document.body.innerHTML = render(n); document.querySelector('svg').style.display = 'block' }", n)
        png = pg.screenshot(omit_background=True)
        Image.open(io.BytesIO(png)).save(root / f"art/{n}.webp", quality=66, alpha_quality=60, method=6)
    if not sys.argv[1:]:
        for n in (180, 192, 512):
            q = p.chromium.launch().new_page(viewport={"width": n, "height": n})
            q.set_content('<body style="margin:0"></body>'); q.add_script_tag(path=str(root / "tools/art-src.js"))
            q.evaluate("n => { document.body.innerHTML = renderIcon(n); document.querySelector('svg').style.display = 'block' }", n)
            q.screenshot(path=str(root / f"icons/icon-{n}.png"))
