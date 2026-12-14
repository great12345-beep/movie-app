"""Draws an original poster and backdrop for every movie. Needs: pip install pillow
The images are already in public/images, so you only run this to change them."""
import random
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

OUT = Path(__file__).resolve().parent.parent / "public" / "images"

# id: (top colour, bottom colour, accent colour, scene)
ART = {
    "the-last-orbit":      ("#070b24", "#3b2a6b", "#f4b860", "planet"),
    "neon-harbor":         ("#12062b", "#b0246f", "#3ff0e0", "city"),
    "paper-mountains":     ("#f6c7a1", "#7fa7c9", "#fff4e0", "mountains"),
    "red-dunes":           ("#f2a65a", "#8c2f1b", "#ffe8b0", "dunes"),
    "the-quiet-forest":    ("#0d1f22", "#4c6b62", "#d9e8d2", "forest"),
    "summer-on-pier-nine": ("#ffb199", "#ff6f91", "#fff1b8", "pier"),
    "deep-blue-signal":    ("#0a4a6e", "#020a1c", "#6ff7ff", "sea"),
    "city-of-kites":       ("#6ec6ff", "#ffd59e", "#e8453c", "kites"),
}

def rgb(h):
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))

def mix(a, b, t):
    return tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3))

def draw(w, h, top, bottom, accent, scene, seed):
    rnd = random.Random(seed)
    img = Image.new("RGB", (w, h))
    d = ImageDraw.Draw(img)
    for y in range(h):                                   # vertical colour gradient
        d.line([(0, y), (w, y)], fill=mix(top, bottom, y / h))
    s = min(w, h)
    cx, cy = w * (0.68 if w > h else 0.5), h * 0.36

    def circle(x, y, r, **kw):
        d.ellipse([x - r, y - r, x + r, y + r], **kw)

    def ridge(base, height, colour, steps):
        pts = [(w * i / steps, h * base - rnd.random() * h * height) for i in range(steps + 1)]
        d.polygon(pts + [(w, h), (0, h)], fill=colour)

    if scene not in ("sea", "forest"):                   # sun or planet
        circle(cx, cy, s * 0.2, fill=accent)
    if scene == "planet":
        for _ in range(220):
            circle(rnd.random() * w, rnd.random() * h, rnd.choice([1, 1, 2, 3]), fill="white")
        d.ellipse([cx - s * .38, cy - s * .07, cx + s * .38, cy + s * .07], outline="white", width=6)
        circle(w * .5, h * 1.55, h * .75, fill=mix(top, (0, 0, 0), .3))
    elif scene == "city":
        x = 0
        while x < w:
            bw, bh = rnd.randint(s // 14, s // 7), rnd.uniform(.2, .5) * h
            d.rectangle([x, h - bh, x + bw, h], fill=mix(top, (0, 0, 0), .25))
            for wy in range(int(h - bh) + 15, h, 34):
                for wx in range(x + 10, x + bw - 14, 24):
                    if rnd.random() < .35:
                        d.rectangle([wx, wy, wx + 9, wy + 13], fill=accent)
            x += bw + 6
    elif scene in ("mountains", "dunes"):
        dark = rgb("#34506e") if scene == "mountains" else rgb("#4a140c")
        steps = 9 if scene == "mountains" else 4
        for i, base in enumerate((.68, .82, .96)):
            ridge(base, .2 if scene == "mountains" else .12, mix(bottom, dark, (i + 1) / 3), steps)
    elif scene == "forest":
        circle(cx, cy, s * 0.13, fill=accent)
        for layer, base in enumerate((.72, .86, 1.02)):
            colour = mix(bottom, (4, 14, 12), (layer + 1) / 3)
            for x in range(-20, w + 60, s // 11):
                th, tw = rnd.uniform(.18, .34) * h, s * .075
                y = h * base
                d.polygon([(x, y - th), (x - tw, y), (x + tw, y)], fill=colour)
            d.rectangle([0, min(h * base - 2, h), w, h], fill=colour)
    elif scene == "pier":
        d.rectangle([0, h * .62, w, h], fill=rgb("#5b4a8a"))
        for i in range(30):
            y, x = h * .64 + i * h * .008, cx + rnd.uniform(-s * .1, s * .1)
            d.line([(x - s * .08, y), (x + s * .08, y)], fill=accent, width=3)
        d.rectangle([0, h * .76, w * .72, h * .79], fill=rgb("#3a2233"))
        for x in range(30, int(w * .72), s // 9):
            d.rectangle([x, h * .79, x + 14, h], fill=rgb("#3a2233"))
    elif scene == "sea":
        for i in range(1, 9):
            circle(cx, h * .7, i * s * .08, outline=mix(accent, bottom, i / 9), width=4)
        d.ellipse([cx - s * .16, h * .66, cx + s * .16, h * .74], fill=accent)
        for _ in range(120):
            circle(rnd.random() * w, rnd.random() * h, rnd.randint(1, 4), outline=accent)
    elif scene == "kites":
        for i in range(9):
            x, y, r = rnd.uniform(.08, .92) * w, rnd.uniform(.12, .65) * h, rnd.uniform(.03, .08) * s
            colour = rgb(rnd.choice(["#e8453c", "#2f6db5", "#2e9e6b", "#7a3fa0"]))
            d.polygon([(x, y - r * 1.4), (x + r, y), (x, y + r * 1.4), (x - r, y)], fill=colour)
            d.line([(x, y + r * 1.4), (x - r, y + r * 3), (x, y + r * 4.5)], fill="white", width=2)
        ridge(.92, .06, rgb("#7a4a3a"), 14)
    return img.filter(ImageFilter.SMOOTH)

OUT.mkdir(parents=True, exist_ok=True)
for n, (movie_id, (top, bottom, accent, scene)) in enumerate(ART.items()):
    for suffix, w, h in (("poster", 600, 900), ("backdrop", 1600, 900)):
        img = draw(w, h, rgb(top), rgb(bottom), rgb(accent), scene, n)
        img.save(OUT / f"{movie_id}-{suffix}.jpg", quality=86)
print("Created", len(ART) * 2, "images in", OUT)
