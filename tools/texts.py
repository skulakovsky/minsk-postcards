"""Local editor for the texts of the site: series descriptions, publisher descriptions and the "Acknowledgements and links".

It works apart from tools/editor.py (postcards, places, place types), so the two can run at the same time:
this one writes only data/series.json, data/publishers.json and data/thanks.json and only reads postcards.json.

Run:      python tools/texts.py            (then open http://localhost:8002/tools/texts.html)
Options:  --port 8002

What it does
- serves the whole site folder (so the pictures work) and save requests: one series (description, back-side sample),
  one publisher (description in two languages and the list of sources), the acknowledgements;
- before every write the old file is copied to tools/backups/ (last 30 copies of each file are kept);
- the file is read again before every write, so manual edits made while the editor is open are not lost.

It listens only on 127.0.0.1 (this computer) and refuses requests that did not come from its own page.
Needs only Python 3, no extra packages.
"""
import json
import re

from editor_common import (ROOT, LOCK, build_pages, check_links, clean_block, clean_text, read_json, serve,
                           write_json)

INFO_LIMIT = 12000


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
        write_json("series.json", series)
        return {"id": sid, "entry": ordered}


def save_publisher(body):
    """body: { id, info: {ru, en}, sources: [str] }  (empty info = remove; empty sources = remove;
    the names ru / en of the publisher are not changed here)"""
    pid = body.get("id")
    with LOCK:
        pubs = read_json("publishers.json")
        if pid not in pubs:
            raise ValueError("No such publisher: " + str(pid))
        entry = dict(pubs[pid])
        if "info" in body:
            src = body.get("info") or {}
            info = {k: v for k, v in ((k, check_links(clean_block(src.get(k, ""), "text " + k, INFO_LIMIT), "text " + k))
                                      for k in ("ru", "en")) if v}
            if info:
                entry["info"] = info
            else:
                entry.pop("info", None)
        if "sources" in body:
            src = body.get("sources") or []
            if not isinstance(src, list):
                raise ValueError("sources: list expected")
            out = []
            for i, s in enumerate(src, 1):
                s = " ".join(str(s).split())
                if len(s) > 600:
                    raise ValueError(f"source {i}: too long")
                if s:
                    out.append(check_links(s, f"source {i}"))
            if out:
                entry["sources"] = out
            else:
                entry.pop("sources", None)
        ordered = {k: entry[k] for k in ("ru", "en", "info", "sources") if k in entry}
        ordered.update({k: v for k, v in entry.items() if k not in ordered})
        pubs[pid] = ordered
        write_json("publishers.json", pubs)
        return {"id": pid, "entry": ordered}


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
        write_json("thanks.json", data)
    return data


def list_backs(body):
    """The pictures in images/backs/ (to choose the back-side sample of a series)."""
    folder = ROOT / "images" / "backs"
    return {"files": sorted(p.name for p in folder.iterdir() if p.is_file()) if folder.is_dir() else []}


ROUTES = {"/api/series": save_series, "/api/publisher": save_publisher, "/api/backs": list_backs,
          "/api/thanks": save_thanks, "/api/build": build_pages}


if __name__ == "__main__":
    serve(__doc__, ROUTES, 8002, "texts.html")
