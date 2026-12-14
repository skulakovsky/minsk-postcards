"""Shared code of the two local editors (tools/editor.py and tools/texts.py): reading and writing the data files
with backups, text cleaning and the small local web server.

It is not run by itself.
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


def write_json(name, data):
    write_text(name, json.dumps(data, ensure_ascii=False, indent=2) + "\n")


# ---- cleaning text ----------------------------------------------------------

def clean_text(value, what):
    if not isinstance(value, str):
        raise ValueError(f"{what}: text expected")
    value = " ".join(value.split())
    if len(value) > 300:
        raise ValueError(f"{what}: too long")
    return value


def clean_block(value, what, limit=6000):
    """Multi-line text (paragraphs separated by an empty line): trims lines, keeps single empty lines between paragraphs."""
    if not isinstance(value, str):
        raise ValueError(f"{what}: text expected")
    lines = [" ".join(line.split()) for line in value.replace("\r\n", "\n").replace("\r", "\n").split("\n")]
    text = re.sub(r"\n{3,}", "\n\n", "\n".join(lines)).strip()
    if len(text) > limit:
        raise ValueError(f"{what}: too long ({len(text)} of {limit} characters)")
    return text


LINK_RE = re.compile(r"\[([^\]]*)\]\(([^)]*)\)")


def check_links(text, what):
    """A link in a text is written [label](https://address); anything else in the brackets is refused."""
    for label, url in LINK_RE.findall(text):
        if not label.strip():
            raise ValueError(f"{what}: link without text: [{label}]({url})")
        if not re.match(r"^https?://\S+$", url.strip(), re.I):
            raise ValueError(f"{what}: the address must start with http:// or https:// (got {url!r})")
    return text


# ---- shared routes ----------------------------------------------------------

def build_pages(body=None):
    """Runs tools/make_pages.py (static pages and sitemap.xml)."""
    done = subprocess.run([sys.executable, str(ROOT / "tools" / "make_pages.py")], capture_output=True, text=True,
                          encoding="utf-8", errors="replace", cwd=str(ROOT), timeout=120)
    if done.returncode:
        raise ValueError((done.stderr or done.stdout).strip()[-400:])
    return {"log": done.stdout.strip()}


# ---- the server -------------------------------------------------------------

def make_handler(routes):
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
            handler = routes.get(path)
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

    return Handler


def serve(doc, routes, default_port, page, before=None):
    """Parses --port, runs the server for the given routes and prints the address of the page."""
    ap = argparse.ArgumentParser(description=doc.split("\n")[0])
    ap.add_argument("--port", type=int, default=default_port)
    args = ap.parse_args()
    if before:
        before()
    server = ThreadingHTTPServer(("127.0.0.1", args.port), make_handler(routes))
    print(f"Editor: http://localhost:{args.port}/tools/{page}   (Ctrl+C to stop)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
