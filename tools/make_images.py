"""Make web images from original scans.

Put originals into scans/, in any subfolders (name = postcard file name from
postcards.json, any extension, e.g. 1-4.5.tif; Cyrillic names are transliterated). File names must be unique across
all folders. Run:  python tools/make_images.py [--force]

Creates images/full (long side 1600 px) and images/thumbs (long side 400 px),
both as .jpg. Then lists scans missing from postcards.json and vice versa.
Needs Pillow:  pip install pillow
"""
import json
import sys
from pathlib import Path

from PIL import Image, ImageOps

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

ROOT = Path(__file__).resolve().parent.parent
SCANS = ROOT / "scans"
SIZES = {"full": 1600, "thumbs": 400}
BACK_SIDE = 1200  # a scan with "00-back" in its name is a sample of a series' back side -> images/backs
SOURCE_EXT = {".jpg", ".jpeg", ".png", ".tif", ".tiff", ".bmp", ".webp"}


CYR = dict(zip("абвгдеёжзийклмнопрстуфхцчшщъыьэюя",
               ["a","b","v","g","d","e","e","zh","z","i","y","k","l","m","n","o","p","r","s","t","u","f","kh","ts","ch","sh","shch","","y","","e","yu","ya"]))


STAR = "+"  # a scan named "...05+.jpg" is on loan from another collector: the mark is cut off the public names


def is_star(stem):
    return stem.endswith(STAR)


def slug(name):
    """ASCII output name: Cyrillic is transliterated, so files survive any hosting. A trailing "+" (loan mark) is dropped."""
    if is_star(name):
        name = name[:-len(STAR)]
    return "".join(CYR.get(ch, ch) for ch in name.lower()) if any(c in CYR for c in name.lower()) else name


def main():
    force = "--force" in sys.argv
    if not SCANS.is_dir():
        sys.exit("Folder scans/ not found: " + str(SCANS))

    for folder in SIZES:
        (ROOT / "images" / folder).mkdir(parents=True, exist_ok=True)

    (ROOT / "images" / "backs").mkdir(parents=True, exist_ok=True)

    made = 0
    stems = set()
    backs = set()
    for src in sorted(SCANS.rglob("*")):
        if not src.is_file() or src.suffix.lower() not in SOURCE_EXT:
            continue
        name = slug(src.stem)
        is_back = "00-back" in name.lower()
        seen = backs if is_back else stems
        if name in seen:
            print("skipped, same name already used in another folder:", src.relative_to(SCANS))
            continue
        seen.add(name)
        if is_back:
            targets = {"backs": ROOT / "images" / "backs" / (name + ".jpg")}
        else:
            targets = {f: ROOT / "images" / f / (name + ".jpg") for f in SIZES}
        if not force and all(t.exists() for t in targets.values()):
            continue
        with Image.open(src) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            for folder, target in targets.items():
                side = BACK_SIDE if is_back else SIZES[folder]
                copy = im.copy()
                copy.thumbnail((side, side), Image.LANCZOS)
                copy.save(target, "JPEG", quality=85, optimize=True, progressive=True)
        made += 1
        print("ok (back sample)" if is_back else "ok", src.name)

    cards = json.loads((ROOT / "data" / "postcards.json").read_text(encoding="utf-8"))
    listed = {Path(c["file"]).stem for c in cards}
    stems -= {s for s in stems if "00-back" in s.lower()}
    print("\nProcessed:", made)
    series_file = ROOT / "data" / "series.json"
    used = {v.get("back") for v in json.loads(series_file.read_text(encoding="utf-8")).values()} if series_file.exists() else set()
    for b in sorted(backs):
        if b + ".jpg" not in used:
            print("back sample is not in data/series.json:", b)
    for s in sorted(stems - listed):
        print("scan is not in postcards.json:", s)
    for s in sorted(listed - stems):
        print("no scan for postcards.json entry:", s)


if __name__ == "__main__":
    main()
