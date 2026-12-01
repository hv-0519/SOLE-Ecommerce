"""
SOLE image importer.

Reads source photos from D:\\Shoes (READ-ONLY: nothing there is modified, moved or
deleted) and writes web-optimised copies into public/products/<id>/.

For every valid photo it produces:
  main.webp   - full shot, max 1600px wide, price badge painted out
  thumb.webp  - 640px wide card image
  d1..d3.webp - detail crops (left / centre / right of the line-up) for the gallery

It also writes scripts/import-report.json listing every file it saw and why any
were skipped (invalid image, duplicate, excluded non-product).

Usage:  python scripts/import_images.py [source_dir]
"""
import hashlib
import json
import os
import sys

from PIL import Image, ImageFilter, UnidentifiedImageError

SRC = sys.argv[1] if len(sys.argv) > 1 else r"D:\Shoes"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "products")
EXTS = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".bmp", ".avif"}
# Brand logo artwork, not a product photo (identified by visual inspection).
EXCLUDE = {"IMG-20261201-WA0013.jpg"}


def product_id(filename):
    stem = os.path.splitext(filename)[0]
    digits = "".join(c for c in stem.split("WA")[-1] if c.isdigit()) or stem
    return "sole-" + digits.lstrip("0").zfill(3)


def find_badge(img):
    """Bounding box of the white price badge in the top-right corner, or None."""
    w, h = img.size
    x0, y0, x1, y1 = int(w * 0.6), 0, w, int(h * 0.16)
    region = img.crop((x0, y0, x1, y1)).convert("RGB")
    px = region.load()
    rw, rh = region.size
    xs, ys = [], []
    for y in range(0, rh, 2):
        for x in range(0, rw, 2):
            r, g, b = px[x, y]
            if r > 225 and g > 225 and b > 225:
                xs.append(x)
                ys.append(y)
    if len(xs) < 400:
        return None
    pad = 18
    return (max(0, x0 + min(xs) - pad), 0, min(w, x0 + max(xs) + pad), min(h, max(ys) + pad))


def greenness(patch):
    small = patch.convert("RGB").resize((32, 16))
    px = list(small.getdata())
    return sum(1 for r, g, b in px if g > r + 12 and g > b + 12) / len(px)


def paint_out(img, box):
    """Cover the badge with the most turf-like patch found in the photo.

    The patch is larger than the badge by FEATHER px on the left/bottom; the
    badge itself is covered at full opacity and only the margin is blended, so
    no trace of the badge outline survives.
    """
    FEATHER = 22
    w, h = img.size
    bx0, by0, bx1, by1 = box
    px0, py0, px1, py1 = max(0, bx0 - FEATHER), 0, w, min(h, by1 + FEATHER)
    pw, ph = px1 - px0, py1 - py0

    candidates = []
    step = max(24, pw // 3)
    for y in (0, int(h * 0.5) - ph // 2, h - ph - 2):
        for x in range(0, w - pw, step):
            # never sample the badge itself
            if y < py1 and x + pw > px0:
                continue
            candidates.append((x, y))
    scored = [(greenness(img.crop((x, y, x + pw, y + ph))), (x, y)) for x, y in candidates]
    score, best = max(scored)
    # The badge itself may overlap a shoe; if the area just around it is not
    # clean turf, patching would smear a shoe, so the caller crops instead.
    surround = img.crop((max(0, bx0 - 60), 0, bx0, by1))
    if score < 0.9 or greenness(surround) < 0.85:
        return None
    patch = img.crop((best[0], best[1], best[0] + pw, best[1] + ph))
    if best[1] != 0:
        # turf texture is lit from the top; flip so tones meet the edge naturally
        patch = patch.transpose(Image.FLIP_TOP_BOTTOM)

    mask = Image.new("L", (pw, ph), 0)
    solid = Image.new("L", (pw - FEATHER // 2, ph - FEATHER // 2), 255)
    mask.paste(solid, (FEATHER // 2, 0))
    mask = mask.filter(ImageFilter.GaussianBlur(FEATHER / 3))
    # re-assert full coverage over the badge box after blurring
    mask.paste(Image.new("L", (bx1 - bx0 + 4, by1 - by0 + 4), 255), (bx0 - px0 - 2, 0))
    img.paste(patch, (px0, py0), mask)
    return best


def save(img, path, width, quality=80):
    im = img.copy()
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(path, "WEBP", quality=quality, method=6)
    return im.size


def main():
    os.makedirs(OUT, exist_ok=True)
    seen_hashes = {}
    report = {"source": SRC, "imported": [], "skipped": []}

    files = []
    for dirpath, _, names in os.walk(SRC):
        for n in names:
            files.append(os.path.join(dirpath, n))
    files.sort()

    for path in files:
        name = os.path.basename(path)
        ext = os.path.splitext(name)[1].lower()
        rel = os.path.relpath(path, SRC)
        if ext not in EXTS:
            report["skipped"].append({"file": rel, "reason": "not an image (" + (ext or "no extension") + ")"})
            continue
        if name in EXCLUDE:
            report["skipped"].append({"file": rel, "reason": "brand/logo artwork, not a product photo"})
            continue
        with open(path, "rb") as fh:
            digest = hashlib.sha256(fh.read()).hexdigest()
        if digest in seen_hashes:
            report["skipped"].append({"file": rel, "reason": "duplicate of " + seen_hashes[digest]})
            continue
        try:
            with Image.open(path) as probe:
                probe.verify()
            img = Image.open(path)
            img.load()
            img = img.convert("RGB")
        except (UnidentifiedImageError, OSError, SyntaxError) as exc:
            report["skipped"].append({"file": rel, "reason": "invalid image: " + str(exc)})
            continue
        seen_hashes[digest] = rel

        pid = product_id(name)
        dest = os.path.join(OUT, pid)
        os.makedirs(dest, exist_ok=True)

        badge = find_badge(img)
        method = "none"
        if badge:
            if paint_out(img, badge):
                method = "patched"
            else:
                img = img.crop((0, badge[3], img.width, img.height))
                method = "cropped"

        main_size = save(img, os.path.join(dest, "main.webp"), 1400, 76)
        save(img, os.path.join(dest, "thumb.webp"), 640, 78)

        # Detail crops: 4:5 portrait windows across the line-up.
        w, h = img.size
        cw = int(h * 0.8 * 0.78)
        ch = int(h * 0.78)
        cy = int(h * 0.14)
        for i, cx_frac in enumerate((0.27, 0.5, 0.73), start=1):
            cx = int(w * cx_frac - cw / 2)
            cx = max(0, min(w - cw, cx))
            crop = img.crop((cx, cy, cx + cw, cy + ch))
            save(crop, os.path.join(dest, f"d{i}.webp"), 900, 80)

        report["imported"].append({
            "id": pid,
            "file": rel,
            "badgeRemoved": method,
            "width": main_size[0],
            "height": main_size[1],
        })
        print(pid, name, method)

    with open(os.path.join(ROOT, "scripts", "import-report.json"), "w", encoding="utf-8") as fh:
        json.dump(report, fh, indent=2)
    print(f"imported={len(report['imported'])} skipped={len(report['skipped'])}")


if __name__ == "__main__":
    main()
