"""Local editor for the data files: postcards, places (tags) and place types.

Fill in titles and tags of postcards, the places and the place types with a picture next to the form, instead of
editing JSON by hand. The texts (series descriptions, publisher descriptions, acknowledgements) are edited in
tools/texts.py: it is a separate program on purpose, the two can run at the same time.

Run:      python tools/editor.py            (then open http://localhost:8001/tools/editor.html)
Options:  --port 8001

What it does
- serves the whole site folder (so the pictures work) and save requests: one postcard, one place, place types;
- before every write the old file is copied to tools/backups/ (last 30 copies of each file are kept);
- the file is read again before every write, so manual edits made while the editor is open are not lost;
- postcards.json keeps its hand-made layout (3 lines per card); tags.json is written with 2-space indent.

It listens only on 127.0.0.1 (this computer) and refuses requests that did not come from its own page.
Needs only Python 3, no extra packages.
"""
import json
import re

from editor_common import LOCK, ID_RE, DATA, build_pages, clean_text, read_json, serve, write_text

UNTITLED = {"ru": "Без названия", "en": "Untitled"}


def dumps(x):
    return json.dumps(x, ensure_ascii=False, separators=(", ", ": "))


def format_cards(cards):
    """The layout of postcards.json: one card = a line of its fields, a line with title, a line with tags."""
    out = []
    for c in cards:
        head = ", ".join(f"{dumps(k)}: {dumps(v)}" for k, v in c.items() if k not in ("title", "tags"))
        out.append(f'  {{ {head},\n    "title": {dumps(c.get("title", UNTITLED))},\n    "tags": {dumps(c.get("tags", []))} }}')
    return "[\n" + ",\n\n".join(out) + "\n]\n"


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


ROUTES = {"/api/card": save_card, "/api/tag": save_tag, "/api/type": save_type, "/api/type-move": move_type,
          "/api/type-delete": delete_type, "/api/build": build_pages}


def check_layout():
    raw = (DATA / "postcards.json").read_text(encoding="utf-8")
    if format_cards(json.loads(raw)) != raw:
        print("Note: postcards.json has a layout that differs from what the editor writes; "
              "the first save will normalise it (a backup is made first).")


if __name__ == "__main__":
    serve(__doc__, ROUTES, 8001, "editor.html", before=check_layout)
