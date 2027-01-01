"""Check the data before uploading the site: mistakes, and what is still to fill in.

Run:      python tools/check_data.py
Options:  --series   list every series with gaps (default: only the 15 least complete)
          --quiet    print only the mistakes and the totals

Two kinds of output
- MISTAKES: things that break the site or the data (invalid JSON, a tag or publisher that does not exist,
  a missing picture, the same id twice, ...). Exit code 1 if there is at least one.
- TO FILL IN: not mistakes, just gaps: postcards without a title or tags, series without a back-side sample,
  places without a map link, scans that are not in postcards.json yet. They never change the exit code.

Also runs `node --check js/app.js` (if Node is installed) and tells if the static pages in pages/ are out of date.
Needs only Python 3, no extra packages.
"""
import argparse
import collections
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
SOURCE_EXT = {".jpg", ".jpeg", ".png", ".tif", ".tiff", ".bmp", ".webp"}
ID_RE = re.compile(r"^[a-z0-9][a-z0-9._-]*$")

CYR = dict(zip("абвгдеёжзийклмнопрстуфхцчшщъыьэюя",
               ["a", "b", "v", "g", "d", "e", "e", "zh", "z", "i", "y", "k", "l", "m", "n", "o", "p", "r", "s", "t",
                "u", "f", "kh", "ts", "ch", "sh", "shch", "", "y", "", "e", "yu", "ya"]))

errors = []


def err(text):
    errors.append(text)


def slug(name):
    """The same rule as in make_images.py: Cyrillic file names become Latin, a trailing "+" (loan mark) is dropped."""
    if name.endswith("+"):
        name = name[:-1]
    low = name.lower()
    return "".join(CYR.get(ch, ch) for ch in low) if any(c in CYR for c in low) else name


def load(name, required=True):
    path = DATA / name
    if not path.exists():
        if required:
            err(f"data/{name}: file not found")
        return {}
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as e:
        err(f"data/{name}: invalid JSON, line {e.lineno} column {e.colno}: {e.msg}")
        return {}


def loc_ok(obj):
    return isinstance(obj, dict) and bool(obj.get("ru") or obj.get("en"))


def untitled(c):
    t = c.get("title") or {}
    ru = (t.get("ru") or "").strip().lower()
    en = (t.get("en") or "").strip().lower()
    return ru in ("", "без названия") and en in ("", "untitled")


def geo_ok(geo):
    """A link (panorama) or {lat, lng} (coords)."""
    if geo is None:
        return True
    if isinstance(geo, str):
        return bool(re.match(r"https?://", geo, re.I))
    return isinstance(geo, dict) and all(isinstance(geo.get(k), (int, float)) for k in ("lat", "lng"))


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--series", action="store_true", help="list all series with gaps")
    ap.add_argument("--quiet", action="store_true", help="only mistakes and totals")
    args = ap.parse_args()

    cards = load("postcards.json")
    tags = load("tags.json")
    pubs = load("publishers.json")
    cities = load("cities.json")
    series = load("series.json", required=False)
    types = load("tag-types.json", required=False)
    periods = load("periods.json", required=False)
    if not isinstance(cards, list):
        err("data/postcards.json: must be a list")
        cards = []

    # ---- mistakes -----------------------------------------------------------
    ids = collections.Counter(c.get("id") for c in cards)
    for i, n in ids.items():
        if n > 1:
            err(f"postcards.json: id '{i}' is used {n} times")
    files = collections.Counter(c.get("file") for c in cards)
    for f, n in files.items():
        if n > 1:
            err(f"postcards.json: file '{f}' is used by {n} postcards")

    for c in cards:
        cid = c.get("id", "?")
        for key in ("id", "file", "city", "publisher", "seriesId", "title", "tags"):
            if key not in c:
                err(f"postcard {cid}: no field '{key}'")
        if c.get("id") and not ID_RE.match(c["id"]):
            err(f"postcard {cid}: id must be lower case Latin letters, digits, dot, dash, underscore")
        if c.get("year") is None and (c.get("yearFrom") is None or c.get("yearTo") is None):
            err(f"postcard {cid}: no year (or yearFrom + yearTo)")
        if c.get("city") not in cities:
            err(f"postcard {cid}: unknown city '{c.get('city')}'")
        if c.get("publisher") not in pubs:
            err(f"postcard {cid}: unknown publisher '{c.get('publisher')}'")
        if not loc_ok(c.get("title")):
            err(f"postcard {cid}: title must be {{\"ru\": ..., \"en\": ...}}")
        if "geo" in c:
            err(f"postcard {cid}: 'geo' was renamed to 'panorama'")
        if "loan" in c and c["loan"] is not True:
            err(f"postcard {cid}: 'loan' must be true (or the field removed)")
        if c.get("panorama") is not None and not (isinstance(c["panorama"], str) and geo_ok(c["panorama"])):
            err(f"postcard {cid}: wrong panorama (a link starting with http)")
        for t in c.get("tags", []):
            if t not in tags:
                err(f"postcard {cid}: unknown tag '{t}'")
            elif tags[t].get("city") and c.get("city") and tags[t]["city"] != c["city"]:
                err(f"postcard {cid}: tag '{t}' belongs to another city")
        if c.get("file"):
            for folder in ("full", "thumbs"):
                if not (ROOT / "images" / folder / c["file"]).exists():
                    err(f"postcard {cid}: no picture images/{folder}/{c['file']} (run tools/make_images.py)")

    for tid, t in tags.items():
        if not t.get("city"):
            err(f"tag '{tid}': no city")
        elif t["city"] not in cities:
            err(f"tag '{tid}': unknown city '{t['city']}'")
        if not t.get("type"):
            err(f"tag '{tid}': no type")
        elif t["type"] not in types:
            err(f"tag '{tid}': unknown type '{t['type']}' (add it to data/tag-types.json)")
        if not (t.get("ru") or t.get("en")):
            err(f"tag '{tid}': no name")
        elif not (t.get("ru") and t.get("en")):
            err(f"tag '{tid}': name only in one language")
        if "geo" in t:
            err(f"tag '{tid}': 'geo' was renamed to 'panorama'")
        if t.get("panorama") is not None and not (isinstance(t["panorama"], str) and geo_ok(t["panorama"])):
            err(f"tag '{tid}': wrong panorama (a link starting with http)")
        if t.get("coords") is not None and not (isinstance(t["coords"], dict) and geo_ok(t["coords"])):
            err(f"tag '{tid}': wrong coords (expected {{lat, lng}})")
        if t.get("period") and t["period"] not in periods:
            err(f"tag '{tid}': unknown period '{t['period']}' (see data/periods.json)")
        same = t.get("same", [])
        for s in ([same] if isinstance(same, str) else same):
            if s not in tags:
                err(f"tag '{tid}': 'same' points to an unknown tag '{s}'")
            elif s == tid:
                err(f"tag '{tid}': 'same' points to itself")

    for pid, p in pubs.items():
        if not (p.get("ru") and p.get("en")):
            err(f"publisher '{pid}': name must be in both languages")
        info = p.get("info")
        if info is not None and not (isinstance(info, dict) and set(info) <= {"ru", "en"} and all(isinstance(v, str) and v.strip() for v in info.values())):
            err(f"publisher '{pid}': info must be {{\"ru\": text, \"en\": text}}")
        src = p.get("sources")
        if src is not None and not (isinstance(src, list) and all(isinstance(x, str) and x.strip() for x in src)):
            err(f"publisher '{pid}': sources must be a list of texts")
        if src and not info:
            err(f"publisher '{pid}': sources without info (they are shown with the text)")

    sids = {c.get("seriesId") for c in cards if c.get("seriesId")}
    for s in sorted(set(series) - sids):
        err(f"series.json: '{s}' has no postcards (typo in the key?)")
    for s, v in series.items():
        if v.get("back") and not (ROOT / "images" / "backs" / v["back"]).exists():
            err(f"series.json: '{s}': no picture images/backs/{v['back']}")
        if "name" in v and not loc_ok(v["name"]):
            err(f"series.json: '{s}': name must be {{\"ru\": ..., \"en\": ...}}")

    for pid, p in periods.items():
        if not loc_ok(p.get("title")):
            err(f"periods.json: '{pid}': no title")

    thanks = load("thanks.json", required=False)
    if thanks:
        rows = list(thanks.get("items") or []) + [thanks.get("note") or {}]
        for i, row in enumerate(rows, 1):
            for lang in ("ru", "en"):
                for label, url in re.findall(r"\[([^\]]*)\]\(([^)]*)\)", (row or {}).get(lang, "")):
                    if not label.strip() or not re.match(r"^https?://\S+$", url):
                        err(f"thanks.json: item {i} {lang}: bad link [{label}]({url})")

    # places tied to a period (tag "period") that sit on a postcard of another period: they are hidden from
    # "Places" of that period, so it is most likely a wrong tag on the postcard
    wrong_period = []
    for c in cards:
        a = c.get("year", c.get("yearFrom"))
        b = c.get("year", c.get("yearTo"))
        if a is None or b is None:
            continue
        for t in c.get("tags", []):
            per = periods.get((tags.get(t) or {}).get("period"))
            if per and ((per.get("to") is not None and a > per["to"]) or (per.get("from") is not None and b < per["from"])):
                wrong_period.append(f"{c.get('id')}: '{t}' is for '{tags[t]['period']}', the postcard is {a if a == b else f'{a}-{b}'}")

    # ---- node --check -------------------------------------------------------
    js_state = "skipped (Node.js not found)"
    node = shutil.which("node")
    if node:
        r = subprocess.run([node, "--check", str(ROOT / "js" / "app.js")], capture_output=True, text=True,
                           encoding="utf-8", errors="replace")
        if r.returncode:
            err("js/app.js: syntax error\n      " + r.stderr.strip().replace("\n", "\n      "))
            js_state = "ERROR"
        else:
            js_state = "ok"

    # ---- static pages up to date? ------------------------------------------
    stale = []
    pages_card = ROOT / "pages" / "card"
    made = {p.name for p in pages_card.glob("*.html")} if pages_card.is_dir() else set()
    want = {re.sub(r"[^a-z0-9._-]+", "-", c["id"].lower()).strip("-") + ".html" for c in cards if c.get("id")}
    if made != want:
        stale.append(f"pages/card: {len(want - made)} missing, {len(made - want)} extra")
    for name in ("postcards.json", "series.json", "tags.json", "publishers.json"):
        p = DATA / name
        site = ROOT / "sitemap.xml"
        if p.exists() and site.exists() and p.stat().st_mtime > site.stat().st_mtime + 1:
            stale.append(f"data/{name} is newer than sitemap.xml")
            break

    # ---- to fill in ---------------------------------------------------------
    by_sid = collections.defaultdict(list)
    for c in cards:
        by_sid[c.get("seriesId", "")].append(c)

    def has_back(s):
        return bool((series.get(s) or {}).get("back"))

    no_title = [c for c in cards if untitled(c)]
    no_tags = [c for c in cards if not c.get("tags")]
    titled_no_tags = [c for c in cards if not untitled(c) and not c.get("tags")]
    used_tags = {t for c in cards for t in c.get("tags", [])}
    unused_tags = sorted(set(tags) - used_tags)
    no_pano = [t for t in used_tags if t in tags and not tags[t].get("panorama")]
    no_coords = [t for t in used_tags if t in tags and not tags[t].get("coords")]
    no_back = sorted(s for s in by_sid if s and not has_back(s))
    no_info = [s for s in by_sid if s and not (series.get(s) or {}).get("info")]
    pub_no_info = [p for p in pubs if not pubs[p].get("info")]

    # scans <-> data
    stems, backs = {}, {}
    plus = set()  # scans named "...+.jpg": on loan from another collector
    scans = ROOT / "scans"
    if scans.is_dir():
        for src in sorted(scans.rglob("*")):
            if src.is_file() and src.suffix.lower() in SOURCE_EXT:
                name = slug(src.stem)
                (backs if "00-back" in name.lower() else stems).setdefault(name, src)
                if src.stem.endswith("+"):
                    plus.add(name)
    loan_cards = {Path(c["file"]).stem for c in cards if c.get("loan") and c.get("file")}
    loan_mismatch = sorted((plus & {Path(c["file"]).stem for c in cards if c.get("file")}) ^ loan_cards) if scans.is_dir() else []
    listed = {Path(c["file"]).stem for c in cards if c.get("file")}
    linked_backs = {Path(v["back"]).stem for v in series.values() if v.get("back")}
    new_scans = sorted(set(stems) - listed)
    no_scan = sorted(listed - set(stems)) if scans.is_dir() else []
    loose_backs = sorted(set(backs) - linked_backs)
    full_dir = ROOT / "images" / "full"
    orphans = sorted(p.stem for p in full_dir.glob("*.jpg") if p.stem not in listed) if full_dir.is_dir() else []

    # ---- output -------------------------------------------------------------
    print(f"Postcards: {len(cards)}   series: {len(sids)}   publishers: {len(pubs)}   places: {len(tags)}")
    print(f"js/app.js syntax: {js_state}")
    print()
    print(f"MISTAKES: {len(errors)}")
    for e in errors:
        print("  -", e)
    if not errors:
        print("  none")
    if stale:
        print("\nSTATIC PAGES MAY BE OUT OF DATE (run: python tools/make_pages.py)")
        for s in stale:
            print("  -", s)

    if wrong_period:
        print(f"\nPLACE FROM ANOTHER PERIOD ON A POSTCARD ({len(wrong_period)}): is the tag or the postcard year wrong?")
        for w in wrong_period[:30]:
            print("  -", w)
        if len(wrong_period) > 30:
            print(f"  ... and {len(wrong_period) - 30} more")

    print("\nTO FILL IN")
    print(f"  postcards without a title:            {len(no_title)} of {len(cards)}")
    print(f"  postcards without places (tags):      {len(no_tags)} of {len(cards)}"
          + (f"   (of them {len(titled_no_tags)} already have a title)" if titled_no_tags else ""))
    print(f"  series without a back-side sample:    {len(no_back)} of {len(sids)}")
    print(f"  series without a description (info): {len(no_info)} of {len(sids)}")
    print(f"  publishers without a description:     {len(pub_no_info)} of {len(pubs)}")
    print(f"  used places without a panorama link:  {len(no_pano)} of {len(used_tags & set(tags))}")
    print(f"  used places without coordinates:      {len(no_coords)} of {len(used_tags & set(tags))}   (no pin on the map)")
    print(f"  places that no postcard uses:         {len(unused_tags)}" + (f"   {', '.join(unused_tags)}" if unused_tags else ""))
    print(f"  scans that are not in postcards.json: {len(new_scans)}" + (f"   {', '.join(new_scans[:8])}{' ...' if len(new_scans) > 8 else ''}" if new_scans else ""))
    print(f"  postcards without a scan in scans/:   {len(no_scan)}" + (f"   {', '.join(no_scan[:8])}{' ...' if len(no_scan) > 8 else ''}" if no_scan else ""))
    print(f"  back-side scans not in series.json:   {len(loose_backs)}" + (f"   {', '.join(loose_backs)}" if loose_backs else ""))
    print(f"  pictures in images/full without a card: {len(orphans)}" + (f"   {', '.join(orphans[:8])}" if orphans else ""))
    print(f"  postcards on loan (loan: true):       {len(loan_cards)}")
    if loan_mismatch:
        print(f"  loan mark differs from the scan name ('+'): {', '.join(loan_mismatch[:8])}"
              "   (edit \"loan\" in postcards.json by hand)")

    if not args.quiet:
        rows = []
        for s, lst in by_sid.items():
            nt = sum(untitled(c) for c in lst)
            ng = sum(not c.get("tags") for c in lst)
            gaps = nt + ng + (0 if has_back(s) else 1)
            if gaps:
                name = (pubs.get(lst[0].get("publisher")) or {}).get("ru", lst[0].get("publisher", ""))
                rows.append((nt + ng, s, name, len(lst), nt, ng, has_back(s)))
        rows.sort(reverse=True)
        shown = rows if args.series else rows[:15]
        print(f"\nSERIES WITH GAPS ({len(rows)}; {'all' if args.series or len(rows) <= 15 else 'the 15 least complete, --series shows all'})")
        print(f"  {'series':32} {'cards':>5} {'no title':>9} {'no tags':>8}  back sample")
        for _, s, name, n, nt, ng, back in shown:
            print(f"  {s[:32]:32} {n:>5} {nt:>9} {ng:>8}  {'yes' if back else 'NO'}   {name}")

    print()
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
