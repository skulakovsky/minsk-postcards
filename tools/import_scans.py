"""Add new scans to the site data in one step.

Run:      python tools/import_scans.py              (import, then rebuild images and check; add --pages to rebuild static pages too)
          python tools/import_scans.py --dry-run    (only show what would be added)

What it does
1. Finds scans in scans/ that are not in data/postcards.json yet. The name must be
   YYYY-token-series.number, e.g. 2007-belpost-1.05.jpg (a back-side sample is 2007-belpost-1.00-back.jpg),
   or, for Russian Empire postcards, the catalog name PUBLISHER-SERIES.NUMBER, e.g. 1-14.5.jpg
   (back: 1-14.00-back.jpg), or, for photographs (folder "1918. Фотографии"), YYYY-photo-NN, e.g. 1918-photo-02.jpg
   (publisher "photographs", series "photographs-YYYY", no series number and no back sample). The publisher and the year come from the earlier postcards of that catalog
   publisher number / series, else from the folder name ("1910. Элиас Каплан").
2. Appends one record per scan to the END of data/postcards.json as text (title "Без названия", no tags).
   Old records are not touched. Appends missing series (with the back-side sample) to data/series.json.
3. Replacement scans: "<name>_R.jpg" replaces the scan of the existing postcard "<name>"; "<name>+_R.jpg" does the
   same and the new scan is from another collector (loan). The old scan moves to scans/_replaced/<folder>/, the new
   one gets the plain name ("<name>.jpg" or "<name>+.jpg"), the "loan" mark of the record follows the new name
   (a "+" sets it, no "+" removes it), the old pictures in images/ are rebuilt. Nothing else in the record changes.
4. Runs make_images.py, make_pages.py and check_data.py, prints a short report.
   Backups of changed data files go to tools/backups/.

The publisher is found from the token in the file name (the same token was used for it before) or from the
folder name ("2007. Белпочта"). If it cannot be found, nothing is written and the report says what to pass:
  --pub TOKEN=publisher-id                  an existing publisher
  --new-pub "TOKEN=publisher-id|Русское название|English name"   a new publisher
Other options: --city ID (default minsk), --no-build (skip step 3).
"""
import argparse
import collections
import datetime
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from make_images import REPLACE_RE, SOURCE_EXT, STAR, in_replaced, slug  # noqa: E402  (same rules as the images)

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
SCANS = ROOT / "scans"
NAME_RE = re.compile(r"^(\d{4})-([a-z0-9][a-z0-9-]*?)-(\d+)\.(\d+[a-z]?(?:-\d+)?)$")
BACK_RE = re.compile(r"^(\d{4})-([a-z0-9][a-z0-9-]*?)-(\d+)\.00-back$")
# Russian Empire postcards (before 1918) use catalog names PUBLISHER_ID-SERIES.NUMBER, e.g. "1-14.5"
# (back: "1-14.00-back"). NUMBER is a digit string "5", a digit with a letter "73a", or a double number "26-12".
CAT_RE = re.compile(r"^(\d+)-(\d+)\.(\d+[a-z]?|\d+-\d+)$")
CAT_BACK_RE = re.compile(r"^(\d+)-(\d+)\.00-back$")
# Photographs (not postcards of a publisher): YYYY-photo-NN, publisher "photographs", series "photographs-YYYY"
PHOTO_RE = re.compile(r"^(\d{4})-photo-(\d+)$")
PHOTO_PUB = "photographs"


def read(name):
    raw = (DATA / name).read_bytes().decode("utf-8")
    return raw, json.loads(raw)


def js(value):
    return json.dumps(value, ensure_ascii=False)


def folder_text(path):
    """'2007. Белпочта' -> 'белпочта'."""
    return re.sub(r"^\d{4}\.\s*", "", path.parent.name).strip().lower()


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--dry-run", action="store_true", help="show what would be added, write nothing")
    ap.add_argument("--no-build", action="store_true", help="do not run make_images, check_data")
    ap.add_argument("--pages", action="store_true", help="also run make_pages (static pages are skipped by default)")
    ap.add_argument("--city", default="minsk")
    ap.add_argument("--pub", action="append", default=[], metavar="TOKEN=ID")
    ap.add_argument("--new-pub", action="append", default=[], metavar="TOKEN=ID|RU|EN")
    args = ap.parse_args()

    if not SCANS.is_dir():
        sys.exit("Folder scans/ not found")

    cards_raw, cards = read("postcards.json")
    series_raw, series = read("series.json")
    pubs_raw, pubs = read("publishers.json")
    cities = json.loads((DATA / "cities.json").read_text(encoding="utf-8"))
    if args.city not in cities:
        sys.exit(f"Unknown city '{args.city}'")

    # token -> publishers that used it before
    token_pubs = collections.defaultdict(set)
    for c in cards:
        m = NAME_RE.match(c.get("catalog", ""))
        if m:
            token_pubs[m.group(2)].add(c["publisher"])
    # catalog publisher number -> publishers, and catalog series -> year
    cat_pubs = collections.defaultdict(set)
    cat_years = collections.defaultdict(collections.Counter)
    for c in cards:
        m = CAT_RE.match(c.get("catalog", ""))
        if m:
            cat_pubs[m.group(1)].add(c["publisher"])
            if c.get("year"):
                cat_years[(m.group(1), m.group(2))][c["year"]] += 1
    for item in args.pub:
        token, _, pid = item.partition("=")
        if pid not in pubs:
            sys.exit(f"--pub {item}: publisher '{pid}' does not exist (use --new-pub to create it)")
        token_pubs[token] = {pid}
    new_pubs = {}
    for item in args.new_pub:
        token, _, rest = item.partition("=")
        parts = [p.strip() for p in rest.split("|")]
        if len(parts) != 3 or not all(parts):
            sys.exit(f'--new-pub "{item}": expected TOKEN=id|Русское название|English name')
        if parts[0] in pubs:
            sys.exit(f"--new-pub: publisher '{parts[0]}' already exists (use --pub)")
        new_pubs[parts[0]] = {"ru": parts[1], "en": parts[2]}
        token_pubs[token] = {parts[0]}
    by_ru = {(p.get("ru") or "").strip().lower(): pid for pid, p in pubs.items()}

    # scans
    stems, backs, loaned = {}, {}, set()
    repl_files = []  # replacement scans "<name>_R.jpg"
    plain_files = collections.defaultdict(list)  # slug -> current scans of that name (replaced ones excluded)
    for src in sorted(SCANS.rglob("*")):
        if src.is_file() and src.suffix.lower() in SOURCE_EXT:
            if in_replaced(src):
                continue
            if REPLACE_RE.match(src.stem):
                repl_files.append(src)
                continue
            name = slug(src.stem)
            plain_files[name].append(src)
            (backs if "00-back" in name.lower() else stems).setdefault(name, src)
            if src.stem.endswith("+"):  # "…05+.jpg": a postcard on loan from another collector
                loaned.add(name)

    listed = {Path(c["file"]).stem for c in cards if c.get("file")}
    ids = {c.get("id") for c in cards}
    new = sorted(s for s in stems if s not in listed)
    ok_name = lambda s: NAME_RE.match(s) or CAT_RE.match(s) or PHOTO_RE.match(s)  # noqa: E731
    bad_names = [s for s in new if not ok_name(s)]
    new = [s for s in new if ok_name(s)]

    problems = []

    def pick(token, src):
        cand = token_pubs.get(token, set())
        if len(cand) == 1:
            return next(iter(cand))
        if len(cand) > 1:
            hit = by_ru.get(folder_text(src))
            if hit in cand:
                return hit
            problems.append(f"token '{token}' is ambiguous ({', '.join(sorted(cand))}) "
                            f"for folder '{src.parent.name}': pass --pub {token}=ID")
            return None
        hit = by_ru.get(folder_text(src))
        if hit:
            token_pubs[token] = {hit}
            return hit
        sug = re.sub(r"[^a-z0-9]+", "-", token.lower()).strip("-")
        problems.append(f"new publisher for token '{token}' (folder '{src.parent.name}'): pass either "
                        f'--pub {token}=EXISTING-ID  or  --new-pub "{token}={sug}|РУССКОЕ НАЗВАНИЕ|ENGLISH NAME"')
        token_pubs[token] = set()
        return None

    def folder_year(src):
        m = re.match(r"^(\d{4})\.", src.parent.name)
        return int(m.group(1)) if m else None

    def cat_pick(num, src):
        cand = cat_pubs.get(num, set())
        if len(cand) == 1:
            return next(iter(cand))
        hit = by_ru.get(folder_text(src))
        if hit and (not cand or hit in cand):
            return hit
        problems.append(f"catalog publisher number '{num}' (folder '{src.parent.name}') is unknown or ambiguous: "
                        f"pass --pub {num}=ID")
        return None

    # replacement scans
    by_id = {c.get("id"): c for c in cards}
    replacements, repl_seen = [], {}
    for src in repl_files:
        rm = REPLACE_RE.match(src.stem)
        base, plus = rm.group(1), bool(rm.group(2))
        cid = slug(base)
        if cid not in by_id:
            problems.append(f"replacement scan '{src.name}': postcard '{cid}' is not in postcards.json "
                            f"(import the original first, or drop the _R if it is a new postcard)")
            continue
        if cid in repl_seen:
            problems.append(f"two replacement scans for '{cid}': '{repl_seen[cid].name}' and '{src.name}'")
            continue
        repl_seen[cid] = src
        old = list(plain_files.get(cid, []))
        target = src.parent / (base + (STAR if plus else "") + src.suffix.lower())
        if target.exists() and target not in old:
            problems.append(f"replacement scan '{src.name}': '{target.name}' already exists")
            continue
        replacements.append({"src": src, "old": old, "id": cid, "target": target, "loan": plus})

    records = []
    for s in new:
        if s in ids:
            problems.append(f"id '{s}' already exists in postcards.json")
            continue
        pm = PHOTO_RE.match(s)
        if pm:
            if PHOTO_PUB not in pubs:
                problems.append(f"publisher '{PHOTO_PUB}' (for {s}) does not exist in publishers.json")
                continue
            records.append({"stem": s, "year": int(pm.group(1)), "pub": PHOTO_PUB, "series": None,
                            "sid": f"{PHOTO_PUB}-{pm.group(1)}", "token": "photo", "loan": s in loaned, "number": None})
            continue
        cm = CAT_RE.match(s)
        if cm:
            num_pub, ser, num = cm.groups()
            pid = token_pubs[num_pub] and next(iter(token_pubs[num_pub])) or cat_pick(num_pub, stems[s])
            years = cat_years.get((num_pub, ser))
            year = years.most_common(1)[0][0] if years else folder_year(stems[s])
            if not pid:
                continue
            if not year:
                problems.append(f"year of '{s}' is unknown: put the scan into a folder like '1910. Name'")
                continue
            records.append({"stem": s, "year": year, "pub": pid, "series": int(ser),
                            "sid": f"{pid}-{ser}", "token": num_pub, "loan": s in loaned,
                            "number": int(num) if num.isdigit() else num})
            continue
        year, token, ser, num = NAME_RE.match(s).groups()
        pid = pick(token, stems[s])
        if not pid:
            continue
        records.append({"stem": s, "year": int(year), "pub": pid, "series": int(ser),
                        "sid": f"{pid}-{year}-{ser}", "token": token, "loan": s in loaned,
                        "number": int(num) if num.isdigit() else num})

    # back-side samples for series that have none
    all_sids = {c["seriesId"] for c in cards if c.get("seriesId")} | {r["sid"] for r in records}
    new_series = {}
    linked_backs = {Path(v["back"]).stem for v in series.values() if v.get("back")}
    for b, src in sorted(backs.items()):
        if b in linked_backs:
            continue
        cm = CAT_BACK_RE.match(b)
        m = BACK_RE.match(b)
        if cm:
            num_pub, ser = cm.groups()
            cand = cat_pubs.get(num_pub) or set()
            if len(cand) != 1:
                cand = {by_ru.get(folder_text(src))} - {None}
            if len(cand) != 1:
                continue
            sid = f"{next(iter(cand))}-{ser}"
        elif m:
            year, token, ser = m.groups()
            cand = token_pubs.get(token) or set()
            if len(cand) != 1:
                cand = {by_ru.get(folder_text(src))} - {None}
            if len(cand) != 1:
                continue  # publisher unknown: it is already reported through the postcards
            sid = f"{next(iter(cand))}-{year}-{ser}"
        else:
            bad_names.append(b)
            continue
        if sid in all_sids and sid not in series:
            new_series[sid] = b + ".jpg"
    loose_backs = [sid for sid in {r["sid"] for r in records if r["series"] is not None}
                   if sid not in series and sid not in new_series]

    # ---- report before writing ----
    by_series = collections.Counter(r["sid"] for r in records)
    print(f"New scans: {len(records)} postcards in {len(by_series)} series; "
          f"new series with back sample: {len(new_series)}; new publishers: {len(new_pubs)}; "
          f"replacement scans: {len(replacements)}")
    for sid, n in sorted(by_series.items()):
        mark = "" if sid in {c.get("seriesId") for c in cards} else "  (new series)"
        print(f"  {sid}: {n}{mark}")
    for r in replacements:
        was = bool(by_id[r["id"]].get("loan"))
        note = "" if was == r["loan"] else ("  (becomes loan *)" if r["loan"] else "  (loan mark removed)")
        print(f"  replace {r['id']}: {r['src'].name} -> {r['target'].name}"
              + ("" if r["old"] else "  (old scan not found in scans/)") + note)
    if loose_backs:
        print("No back-side sample (…-S.00-back.jpg) for:", ", ".join(sorted(loose_backs)))
    if bad_names:
        print("Skipped, name does not match YYYY-token-series.number:", ", ".join(bad_names[:12])
              + (" ..." if len(bad_names) > 12 else ""))
    if problems:
        print("\nNOT IMPORTED, resolve first:")
        for p in dict.fromkeys(problems):
            print("  -", p)
        sys.exit(1)
    if not records and not new_series and not replacements:
        print("Nothing to import.")
        return
    if args.dry_run:
        print("\nDry run: nothing written.")
        return

    # ---- write (text append, old text is untouched) ----
    stamp = datetime.datetime.now().strftime("%Y%m%d-%H%M%S")
    backup = ROOT / "tools" / "backups"
    backup.mkdir(exist_ok=True)

    def nl(raw):
        return "\r\n" if "\r\n" in raw else "\n"

    def append(name, raw, chunk_for_last, closing):
        """Insert chunk before the final closing bracket, keep the file's own line endings."""
        if not (backup / f"{Path(name).stem}.before-import-{stamp}.json").exists():
            shutil.copy2(DATA / name, backup / f"{Path(name).stem}.before-import-{stamp}.json")
        end = raw.rstrip().rfind(closing)
        head = raw[:end].rstrip()
        (DATA / name).write_bytes((head + chunk_for_last + nl(raw) + raw[end:]).encode("utf-8"))

    # replacements: old scans go to scans/_replaced/, the new scan gets the plain name, the loan mark follows it
    loan_changed = []
    for r in replacements:
        for o in r["old"]:
            dest = SCANS / "_replaced" / o.parent.relative_to(SCANS) / o.name
            if dest.exists():
                dest = dest.with_name(f"{dest.stem}.{stamp}{dest.suffix}")
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(o), str(dest))
        r["src"].rename(r["target"])
        for folder in ("full", "thumbs"):  # make_images makes them again from the new scan
            (ROOT / "images" / folder / (r["id"] + ".jpg")).unlink(missing_ok=True)
        if bool(by_id[r["id"]].get("loan")) != r["loan"]:
            m = re.search(r'^ *\{ "id": ' + re.escape(js(r["id"])) + r',[^\n]*$', cards_raw, re.M)
            line = m.group(0).rstrip("\r")
            new_line = line + ' "loan": true,' if r["loan"] else line.replace(' "loan": true,', "")
            cards_raw = cards_raw[:m.start()] + new_line + cards_raw[m.start() + len(line):]
            loan_changed.append(r["id"])
    if loan_changed:
        shutil.copy2(DATA / "postcards.json", backup / f"postcards.before-import-{stamp}.json")
        (DATA / "postcards.json").write_bytes(cards_raw.encode("utf-8"))

    if records:
        n = nl(cards_raw)
        parts = []
        for r in sorted(records, key=lambda r: (r["year"], r["token"], r["series"] or 0, str(r["number"] or r["stem"]).zfill(4))):
            numbering = "" if r["series"] is None else f'"series": {r["series"]}, "number": {js(r["number"])},'
            parts.append(
                f'  {{ "id": {js(r["stem"])}, "file": {js(r["stem"] + ".jpg")}, "catalog": {js(r["stem"])}, '
                f'"city": {js(args.city)}, "year": {r["year"]}, "publisher": {js(r["pub"])}, '
                f'"seriesId": {js(r["sid"])},' + (" " + numbering if numbering else "")
                + (' "loan": true,' if r["loan"] else "") + f'{n}'
                f'    "title": {{"ru": "Без названия", "en": "Untitled"}},{n}'
                f'    "tags": [] }}')
        chunk = "," + n + n + ("," + n + n).join(parts)
        append("postcards.json", cards_raw, chunk, "]")
    if new_series:
        n = nl(series_raw)
        chunk = "," + n + ("," + n).join(f'  {js(k)}: {{{n}    "back": {js(v)}{n}  }}' for k, v in new_series.items())
        append("series.json", series_raw, chunk, "}")
    if new_pubs:
        n = nl(pubs_raw)
        chunk = "," + n + ("," + n).join(
            f'  {js(k)}: {{{n}    "ru": {js(v["ru"])},{n}    "en": {js(v["en"])}{n}  }}' for k, v in new_pubs.items())
        append("publishers.json", pubs_raw, chunk, "}")

    # every written file must still be valid JSON
    for name in ("postcards.json", "series.json", "publishers.json"):
        try:
            json.loads((DATA / name).read_text(encoding="utf-8"))
        except json.JSONDecodeError as e:
            sys.exit(f"data/{name} is broken after the import ({e}); restore it from tools/backups/ (stamp {stamp})")

    # one line in the private log
    log = ROOT / "docs" / "DATA_LOG.md"
    if log.exists():
        text = log.read_bytes().decode("utf-8")
        line = (f"- Import {datetime.date.today()} (import_scans.py): {len(records)} postcards"
                f" ({', '.join(f'{s} {n}' for s, n in sorted(by_series.items()))})"
                + (f"; new publishers: {', '.join(new_pubs)}" if new_pubs else "")
                + (f"; scans replaced: {', '.join(r['id'] for r in replacements)}"
                   + (f" (loan mark changed: {', '.join(loan_changed)})" if loan_changed else "") if replacements else "")
                + ". Titles and tags of new postcards are empty.")
        sep = nl(text)
        log.write_bytes((text.rstrip("\r\n") + sep + line + sep).encode("utf-8"))
    if replacements:
        print(f"Replaced scans: {len(replacements)} (old ones are in scans/_replaced/); "
              f"upload the rebuilt images/full and images/thumbs of: {', '.join(r['id'] for r in replacements)}")
    print(f"\nWritten. Backups: tools/backups/*.before-import-{stamp}.json")

    if args.no_build:
        return

    # ---- rebuild and check ----
    def run(*cmd):
        r = subprocess.run([sys.executable, *cmd], cwd=ROOT, capture_output=True, text=True,
                           encoding="utf-8", errors="replace")
        return r.returncode, r.stdout + r.stderr

    code, out = run("tools/make_images.py")
    lines = out.splitlines()
    print(f"make_images: {sum(l.startswith('ok') for l in lines)} pictures made" + ("" if code == 0 else "  FAILED"))
    for l in lines:
        if l.startswith(("skipped", "scan is not", "no scan", "back sample is not")) or "Error" in l:
            print("  ", l)
    if args.pages:
        code, out = run("tools/make_pages.py")
        tail = [l for l in out.splitlines() if l.strip()][-1:] or [""]
        print("make_pages:", "ok" if code == 0 else "FAILED", "|", tail[0])
    else:
        print("make_pages: skipped (pass --pages to rebuild static pages)")
    code, out = run("tools/check_data.py", "--quiet")
    head = out.split("TO FILL IN")[0].strip()
    print("check_data:", "ok" if code == 0 else "MISTAKES")
    print(head)
    sys.exit(code)


if __name__ == "__main__":
    main()
