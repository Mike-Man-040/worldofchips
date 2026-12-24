"""Static 3-tier price-ladder PNG for /global-chip-price-report-2027/. Needs Pillow.
Prices are read from data/price-report-2027/prices.csv and plotted as given."""
import csv, os
from collections import defaultdict
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
rows = list(csv.DictReader(open(os.path.join(ROOT, "data", "price-report-2027", "prices.csv"), encoding="utf-8")))
by = defaultdict(dict)
for r in rows:
    by[r["country"]][r["tier"]] = r
order = [
    "United Kingdom", "United States", "Australia", "Japan", "Germany", "Spain",
    "Netherlands", "Italy", "France", "Canada", "Sweden",
]
pf = "/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf"
sans = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
sb = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
W, H = 1200, 780
im = Image.new("RGB", (W, H), "#FFF8EC")
g = ImageDraw.Draw(im)
title = ImageFont.truetype(pf, 40)
g.rectangle([0, 0, W, 88], fill="#1A1108")
g.rectangle([0, 88, W, 94], fill="#C48A20")
g.text((48, 44), "World of Chips", font=ImageFont.truetype(pf, 28), fill="#F5ECD7", anchor="lm")
g.text((48, 120), "Global Chip Price Report 2027", font=title, fill="#3D2B0F")
g.text((48, 168), "USD per 100g  ·  store-brand → mainstream → kettle  ·  accessed 24 December 2026", font=ImageFont.truetype(sans, 20), fill="#6B5A3E")
mx = max(float(r["price_per_100g_usd"]) for r in rows)
x0, x1 = 280, 980
top, rowh = 210, 44
for i, country in enumerate(order):
    y = top + i * rowh
    g.text((x0 - 16, y + 10), country, font=ImageFont.truetype(sb, 18), fill="#1A1108", anchor="ra")
    store_s = by[country]["Store-brand"]["price_per_100g_usd"]
    main_s = by[country]["Mainstream"]["price_per_100g_usd"]
    kettle_s = by[country]["Premium/Kettle"]["price_per_100g_usd"]
    store, main, kettle = float(store_s), float(main_s), float(kettle_s)

    def xpos(v):
        return x0 + int((x1 - x0) * v / mx)

    g.line([xpos(store), y + 16, xpos(kettle), y + 16], fill="#3D2B0F", width=3)
    for v, col in ((store, "#4A8C5C"), (main, "#C48A20"), (kettle, "#D44B2C")):
        x = xpos(v)
        g.ellipse([x - 8, y + 8, x + 8, y + 24], fill=col, outline="#FFF8EC")
    g.text((x1 + 16, y + 8), f"${store_s}   ${main_s}   ${kettle_s}", font=ImageFont.truetype(sans, 14), fill="#1A1108")
g.text((48, H - 48), "worldofchips.com/global-chip-price-report-2027/", font=ImageFont.truetype(sb, 20), fill="#C48A20")
g.text((48, H - 78), "Green = store-brand   Gold = mainstream   Red = premium/kettle. FX: ECB via Frankfurter, 23 December 2026.", font=ImageFont.truetype(sans, 16), fill="#6B5A3E")
out = os.path.join(ROOT, "assets", "global-chip-price-report-2027.png")
im.save(out, optimize=True)
print("wrote", os.path.relpath(out, ROOT), W, H)
