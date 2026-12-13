"""Local editor for the data files: postcards, places (tags), place types, series and the "Acknowledgements and links" text.

Fill in titles and tags of postcards, the places (tags), the place types, the series descriptions and the
acknowledgements of the About page with a picture next to the form, instead of editing JSON by hand.

Run:      python tools/editor.py            (then open http://localhost:8001/tools/editor.html)
Options:  --port 8001

What it does
- serves the whole site folder (so the pictures work) and save requests: one postcard, one place, place types,
  one series (description, back-side sample), the acknowledgements (data/thanks.json);
- before every write the old file is copied to tools/backups/ (last 30 copies of each file are kept);
- the file is read again before every write, so manual edits made while the editor is open are not lost;
- postcards.json keeps its hand-made layout (3 lines per card); tags.json is written with 2-space indent.

It listens only on 127.0.0.1 (this computer) and refuses requests that did not come from its own page.
Needs only Python 3, no extra packages.
"""
import argparse
import datetime
import json
import re
import shutil
import subprocess
import sys
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
BACKUPS = ROOT / "tools" / "backups"
KEEP_BACKUPS = 30
ID_RE = re.compile(r"^[a-z0-9][a-z0-9._-]*$")
LOCK = threading.Lock()
UNTITLED = {"ru": "Без названия", "en": "Untitled"}


# ---- reading and writing ----------------------------------------------------

def read_json(name):
    return json.loads((DATA / name).read_text(encoding="utf-8"))


def backup(name):
    path = DATA / name
    if not path.exists():
        return
    BACKUPS.mkdir(parents=True, exist_ok=True)
    stamp = datetime.datetime.now().strftime("%Y%m%d-%H%M%S-%f")
    shutil.copy2(path, BACKUPS / f"{path.stem}.{stamp}.json")
    old = sorted(BACKUPS.glob(f"{path.stem}.*.json"))
    for extra in old[:-KEEP_BACKUPS]:
        extra.unlink()


def dumps(x):
    return json.dumps(x, ensure_ascii=False, separators=(", ", ": "))


def format_cards(cards):
    """The layout of postcards.json: one card = a line of its fields, a line with title, a line with tags."""
    out = []
    for c in cards:
        head = ", ".join(f"{dumps(k)}: {dumps(v)}" for k, v in c.items() if k not in ("title", "tags"))
        out.append(f'  {{ {head},\n    "title": {dumps(c.get("title", UNTITLED))},\n    "tags": {dumps(c.get("tags", []))} }}')
    return "[\n" + ",\n\n".join(out) + "\n]\n"


def write_text(name, text):
    """Writes the file keeping its line endings (the data files here use CRLF), after making a backup."""
    path = DATA / name
    crlf = path.exists() and b"\r\n" in path.read_bytes()
    if crlf:
        text = text.replace("\r\n", "\n").replace("\n", "\r\n")
    backup(name)
    tmp = DATA / (name + ".tmp")
    tmp.write_bytes(text.encode("utf-8"))
    tmp.replace(path)


def clean_text(value, what):
    if not isinstance(value, str):
        raise ValueError(f"{what}: text expected")
    value = " ".join(value.split())
    if len(value) > 300:
        raise ValueError(f"{what}: too long")
    return value


def save_card(body):
    """body: { id, title: {ru, en}, tags: [ids] }"""
    cid = body.get("id")
    with LOCK:
        cards = read_json("postcards.json")
        tags = read_json("tags.json")
        card = next((c for c in cards if c["id"] == cid), None)
        if card is None:
            raise ValueError("No such postcard: " + str(cid))
        title = body.get("title") or {}
        ru = clean_text(title.get("ru", ""), "title ru")
        en = clean_text(title.get("en", ""), "title en")
        if not ru and not en:
            card["title"] = dict(UNTITLED)
        else:
            card["title"] = {"ru": ru or en, "en": en or ru}
        new_tags = body.get("tags") or []
        if not isinstance(new_tags, list) or not all(isinstance(t, str) for t in new_tags):
            raise ValueError("tags: list of ids expected")
        unknown = [t for t in new_tags if t not in tags]
        if unknown:
            raise ValueError("Unknown tags: " + ", ".join(unknown))
        card["tags"] = list(dict.fromkeys(new_tags))
        write_text("postcards.json", format_cards(cards))
        return {"title": card["title"], "tags": card["tags"]}


def parse_coords(value):
    """'53.9006, 27.5590' (or '53.9006 27.5590', or {lat, lng}) -> {"lat": 53.9006, "lng": 27.559}; empty -> None."""
    if value in (None, ""):
        return None
    if isinstance(value, dict):
        nums = [value.get("lat"), value.get("lng")]
    else:
        nums = re.findall(r"-?\d+(?:[.,]\d+)?", str(value))
        if len(nums) != 2:
            if not nums:
                return None if not str(value).strip() else _bad_coords()
            _bad_coords()
    try:
        lat, lng = (float(str(x).replace(",", ".")) for x in nums)
    except (TypeError, ValueError):
        _bad_coords()
    if not (-90 <= lat <= 90 and -180 <= lng <= 180):
        _bad_coords()
    return {"lat": round(lat, 6), "lng": round(lng, 6)}


def _bad_coords():
    raise ValueError("Coordinates: two numbers expected, latitude then longitude, e.g. 53.9006, 27.5590")


def save_tag(body):
    """body: { id, create?, city, type, ru, en, panorama?, coords?, period?, same? }  (empty panorama / coords / period / same = remove)"""
    tid = body.get("id")
    if not isinstance(tid, str) or not tid:
        raise ValueError("Tag id is required")
    if body.get("create") and not ID_RE.match(tid):
        # the rule applies to new places only; older ids (e.g. with capital letters) can still be edited
        raise ValueError("Tag id: only a-z (lower case), 0-9, dot, dash, underscore (got %r)" % (tid,))
    with LOCK:
        tags = read_json("tags.json")
        types = read_json("tag-types.json")
        cities = read_json("cities.json")
        exists = tid in tags
        if body.get("create") and exists:
            raise ValueError("A place with this id already exists: " + tid)
        if not body.get("create") and not exists:
            raise ValueError("No such place: " + tid)
        tag = dict(tags.get(tid, {}))
        city = body.get("city") or tag.get("city")
        ttype = body.get("type") or tag.get("type")
        if city not in cities:
            raise ValueError("Unknown city: %s" % city)
        if ttype not in types:
            raise ValueError("Unknown type: %s" % ttype)
        ru = clean_text(body.get("ru", ""), "name ru")
        en = clean_text(body.get("en", ""), "name en")
        if not ru and not en:
            raise ValueError("Name is required")
        tag["city"], tag["type"], tag["ru"], tag["en"] = city, ttype, ru or en, en or ru
        pano = body.get("panorama")
        if isinstance(pano, str) and pano.strip():
            pano = pano.strip()
            if not re.match(r"^https?://", pano, re.I):
                raise ValueError("Panorama link must start with http:// or https://")
            tag["panorama"] = pano
        elif pano in ("", None):
            tag.pop("panorama", None)
        if "coords" in body:  # typed by hand, independent of the panorama link; empty = remove
            pt = parse_coords(body.get("coords"))
            if pt:
                tag["coords"] = pt
            else:
                tag.pop("coords", None)
        if "period" in body:
            per = body.get("period") or ""
            if per and per not in read_json("periods.json"):
                raise ValueError("Unknown period: %s" % per)
            if per:
                tag["period"] = per
            else:
                tag.pop("period", None)
        if "same" in body:
            same = body.get("same")
            if isinstance(same, str):
                same = [x.strip() for x in re.split(r"[,\s]+", same) if x.strip()]
            if not isinstance(same, list):
                raise ValueError("same: list of place ids expected")
            bad = [x for x in same if x not in tags or x == tid]
            if bad:
                raise ValueError("Unknown places in 'same': " + ", ".join(bad))
            same = list(dict.fromkeys(same))
            if same:
                tag["same"] = same[0] if len(same) == 1 else same
            else:
                tag.pop("same", None)
        ordered = {k: tag[k] for k in ("city", "type", "period", "ru", "en") if k in tag}
        for k, v in tag.items():
            if k not in ordered:
                ordered[k] = v
        tags[tid] = ordered
        write_text("tags.json", json.dumps(tags, ensure_ascii=False, indent=2) + "\n")
        return {"id": tid, "tag": ordered}


def format_types(types):
    """The layout of tag-types.json: one type = 'title' and 'name' lines, each with ru and en on one line."""
    def pair(p):
        return "{ " + ", ".join(f"{dumps(k)}: {dumps(v)}" for k, v in p.items()) + " }"
    out = [f'  {dumps(k)}: {{\n    "title": {pair(v["title"])},\n    "name": {pair(v["name"])}\n  }}' for k, v in types.items()]
    return "{\n" + ",\n".join(out) + "\n}\n"


def save_type(body):
    """body: { id, create?, title: {ru, en}, name: {ru, en} }
    title = heading of the group on the Places page (plural); name = label of one place on a postcard (singular)."""
    tid = body.get("id")
    if not isinstance(tid, str) or not tid:
        raise ValueError("Type id is required")
    if body.get("create") and not ID_RE.match(tid):
        raise ValueError("Type id: only a-z (lower case), 0-9, dot, dash, underscore (got %r)" % (tid,))
    with LOCK:
        types = read_json("tag-types.json")
        exists = tid in types
        if body.get("create") and exists:
            raise ValueError("A type with this id already exists: " + tid)
        if not body.get("create") and not exists:
            raise ValueError("No such type: " + tid)
        entry = {}
        for field, label in (("title", "Group title"), ("name", "Name")):
            src = body.get(field) or {}
            ru = clean_text(src.get("ru", ""), label + " ru")
            en = clean_text(src.get("en", ""), label + " en")
            if not ru and not en:
                raise ValueError(label + " is required")
            entry[field] = {"ru": ru or en, "en": en or ru}
        types[tid] = entry
        write_text("tag-types.json", format_types(types))
        return {"id": tid, "type": entry, "order": list(types)}


def move_type(body):
    """body: { id, dir: -1 | 1 }  (the order of the file is the order of the groups on the Places page)"""
    tid, step = body.get("id"), body.get("dir")
    if step not in (-1, 1):
        raise ValueError("dir: -1 or 1 expected")
    with LOCK:
        types = read_json("tag-types.json")
        keys = list(types)
        if tid not in keys:
            raise ValueError("No such type: %s" % tid)
        i, j = keys.index(tid), keys.index(tid) + step
        if 0 <= j < len(keys):
            keys[i], keys[j] = keys[j], keys[i]
            write_text("tag-types.json", format_types({k: types[k] for k in keys}))
        return {"order": keys}


def delete_type(body):
    """body: { id }  (refused while some place still uses the type)"""
    tid = body.get("id")
    with LOCK:
        types = read_json("tag-types.json")
        if tid not in types:
            raise ValueError("No such type: %s" % tid)
        used = [k for k, t in read_json("tags.json").items() if t.get("type") == tid]
        if used:
            raise ValueError("Type is used by %d place(s), e.g. %s. Move them to another type first." % (len(used), ", ".join(used[:3])))
        del types[tid]
        write_text("tag-types.json", format_types(types))
        return {"order": list(types)}


def clean_block(value, what, limit=6000):
    """Multi-line text (paragraphs separated by an empty line): trims lines, keeps single empty lines between paragraphs."""
    if not isinstance(value, str):
        raise ValueError(f"{what}: text expected")
    lines = [" ".join(line.split()) for line in value.replace("\r\n", "\n").replace("\r", "\n").split("\n")]
    text = re.sub(r"\n{3,}", "\n\n", "\n".join(lines)).strip()
    if len(text) > limit:
        raise ValueError(f"{what}: too long ({len(text)} of {limit} characters)")
    return text


def series_ids():
    """The same rule as sid() in js/app.js: seriesId, or publisher-series."""
    out = {}
    for c in read_json("postcards.json"):
        k = c.get("seriesId") or (f'{c.get("publisher", "")}-{c["series"]}' if c.get("series") is not None else "")
        if k:
            out[k] = out.get(k, 0) + 1
    return out


def save_series(body):
    """body: { id, back?, info: {ru, en} }  (empty back = remove; empty info = remove; a missing key is left as it is)"""
    sid = body.get("id")
    with LOCK:
        if sid not in series_ids():
            raise ValueError("No such series: " + str(sid))
        series = read_json("series.json")
        entry = dict(series.get(sid, {}))
        if "back" in body:
            back = (body.get("back") or "").strip()
            if back:
                if "/" in back or "\\" in back or not (ROOT / "images" / "backs" / back).is_file():
                    raise ValueError("No such picture in images/backs/: " + back)
                entry["back"] = back
            else:
                entry.pop("back", None)
        if "info" in body:
            src = body.get("info") or {}
            info = {k: v for k, v in ((k, clean_block(src.get(k, ""), "description " + k)) for k in ("ru", "en")) if v}
            if info:
                entry["info"] = info
            else:
                entry.pop("info", None)
        ordered = {k: entry[k] for k in ("back", "info") if k in entry}
        ordered.update({k: v for k, v in entry.items() if k not in ordered})
        if ordered:
            series[sid] = ordered
        else:
            series.pop(sid, None)
        write_text("series.json", json.dumps(series, ensure_ascii=False, indent=2) + "\n")
        return {"id": sid, "entry": ordered}


LINK_RE = re.compile(r"\[([^\]]*)\]\(([^)]*)\)")


def check_links(text, what):
    """A link in a text is written [label](https://address); anything else in the brackets is refused."""
    for label, url in LINK_RE.findall(text):
        if not label.strip():
            raise ValueError(f"{what}: link without text: [{label}]({url})")
        if not re.match(r"^https?://\S+$", url.strip(), re.I):
            raise ValueError(f"{what}: the address must start with http:// or https:// (got {url!r})")
    return text


def save_thanks(body):
    """body: { items: [{ru, en}], note: {ru, en} }  -> data/thanks.json (the "Acknowledgements and links" part of About)"""
    items = body.get("items")
    if not isinstance(items, list):
        raise ValueError("items: list expected")
    out_items = []
    for i, it in enumerate(items, 1):
        if not isinstance(it, dict):
            raise ValueError(f"item {i}: object expected")
        row = {}
        for k in ("ru", "en"):
            v = " ".join(str(it.get(k, "")).split())
            if len(v) > 800:
                raise ValueError(f"item {i} {k}: too long")
            if v:
                row[k] = check_links(v, f"item {i} {k}")
        if row:
            out_items.append(row)
    note = {}
    for k in ("ru", "en"):
        v = " ".join(str((body.get("note") or {}).get(k, "")).split())
        if len(v) > 800:
            raise ValueError(f"note {k}: too long")
        if v:
            note[k] = check_links(v, f"note {k}")
    data = {"items": out_items, "note": note}
    with LOCK:
        write_text("thanks.json", json.dumps(data, ensure_ascii=False, indent=2) + "\n")
    return data


def list_backs(body):
    """The pictures in images/backs/ (to choose the back-side sample of a series)."""
    folder = ROOT / "images" / "backs"
    return {"files": sorted(p.name for p in folder.iterdir() if p.is_file()) if folder.is_dir() else []}


def build_pages():
    """Runs tools/make_pages.py (static pages and sitemap.xml)."""
    done = subprocess.run([sys.executable, str(ROOT / "tools" / "make_pages.py")], capture_output=True, text=True,
                          encoding="utf-8", errors="replace", cwd=str(ROOT), timeout=120)
    if done.returncode:
        raise ValueError((done.stderr or done.stdout).strip()[-400:])
    return {"log": done.stdout.strip()}


ROUTES = {"/api/card": save_card, "/api/tag": save_tag, "/api/type": save_type, "/api/type-move": move_type,
          "/api/type-delete": delete_type, "/api/series": save_series, "/api/backs": list_backs, "/api/thanks": save_thanks,
          "/api/build": lambda body: build_pages()}


# ---- the server -------------------------------------------------------------

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def host_ok(self):
        host = self.headers.get("Host", "")
        port = self.server.server_address[1]
        return host in (f"localhost:{port}", f"127.0.0.1:{port}")

    def reply(self, code, payload):
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self):
        if not self.host_ok():
            return self.reply(403, {"error": "bad host"})
        if self.path.split("?")[0].startswith(("/tools/backups", "/scans", "/do-not-upload")):
            return self.reply(404, {"error": "not found"})
        super().do_GET()

    do_HEAD = do_GET

    def do_POST(self):
        path = self.path.split("?")[0]
        if not self.host_ok():
            return self.reply(403, {"error": "bad host"})
        origin = self.headers.get("Origin")
        if origin and origin.split("://", 1)[-1] != self.headers.get("Host"):
            return self.reply(403, {"error": "bad origin"})
        if self.headers.get("X-Editor") != "1":
            return self.reply(403, {"error": "not from the editor page"})
        handler = ROUTES.get(path)
        if handler is None:
            return self.reply(404, {"error": "not found"})
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if length > 100_000:
                raise ValueError("request too large")
            body = json.loads(self.rfile.read(length).decode("utf-8") or "{}")
            if not isinstance(body, dict):
                raise ValueError("object expected")
            self.reply(200, {"ok": True, **handler(body)})
        except (ValueError, KeyError, json.JSONDecodeError) as e:
            self.reply(400, {"ok": False, "error": str(e)})
        except Exception as e:  # keep the editor alive, show the reason in the page
            self.reply(500, {"ok": False, "error": f"{type(e).__name__}: {e}"})

    def log_message(self, fmt, *args):
        if "/api/" in (args[0] if args else ""):
            sys.stdout.write("%s\n" % (fmt % args))


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--port", type=int, default=8001)
    args = ap.parse_args()

    raw = (DATA / "postcards.json").read_text(encoding="utf-8")
    if format_cards(json.loads(raw)) != raw:
        print("Note: postcards.json has a layout that differs from what the editor writes; "
              "the first save will normalise it (a backup is made first).")
    server = ThreadingHTTPServer(("127.0.0.1", args.port), Handler)
    print(f"Editor: http://localhost:{args.port}/tools/editor.html   (Ctrl+C to stop)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
