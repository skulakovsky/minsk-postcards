"""Make static HTML pages for search engines, and sitemap.xml.

The site itself is one page with #/ routing, so a search engine sees only the home page.
This script writes a plain HTML page (no JavaScript needed) for every postcard, every publisher, every series,
every place (tag), the list of places and the list of publishers into pages/, and lists them all in sitemap.xml.
The pages of postcards are also the addresses that the "copy link" button gives out: they carry the picture,
the title and the description for link previews in messengers and social networks.
Cards in the lists of series and places link into the gallery (#/card/<id>), and every page has a link
"open in the gallery", so people who land on a static page continue in the normal site.

Run after adding or changing data:   python tools/make_pages.py
Options:  --base https://www.postcard-museum.by/   (the address of the site; default is that one)

pages/ is rebuilt from scratch on every run: do not edit files in it by hand.
Needs only Python 3, no extra packages.
"""
import argparse
import datetime
import html
import json
import re
import shutil
import sys
from collections import Counter
from pathlib import Path
from urllib.parse import quote, urlparse

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
OUT = ROOT / "pages"
DEFAULT_BASE = "https://www.postcard-museum.by/"

CSS_VERSION = 136  # keep equal to the ?v= of css/style.css in index.html
METRIKA_HEAD = "  <!-- Yandex.Metrika counter (not on localhost, so that the owner's own checks do not count) -->\n  <script>\n    if (location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {\n      (function(m,e,t,r,i,k,a){\n        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};\n        m[i].l=1*new Date();\n        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}\n        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)\n      })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js?id=114887566', 'ym');\n      ym(114887566, 'init', {ssr: true, clickmap: true, trackLinks: true, accurateTrackBounce: true, trackHash: true, webvisor: false, referrer: document.referrer, url: location.href});\n    }\n  </script>\n"
METRIKA_BODY = '  <noscript><div><img src="https://mc.yandex.ru/watch/114887566" style="position:absolute; left:-9999px;" alt=""></div></noscript>\n'
SITE_TITLE = "Музей открыток Минска"
TAGLINE = "Больше чем просто открытки"

CYR = dict(zip("абвгдеёжзийклмнопрстуфхцчшщъыьэюя",
               ["a", "b", "v", "g", "d", "e", "e", "zh", "z", "i", "y", "k", "l", "m", "n", "o", "p", "r", "s", "t",
                "u", "f", "kh", "ts", "ch", "sh", "shch", "", "y", "", "e", "yu", "ya"]))


def load(name, default=None):
    path = DATA / name
    if not path.exists():
        return default
    return json.loads(path.read_text(encoding="utf-8"))


def slug(text):
    """A file name that is safe on any hosting: lower case, Latin letters, digits, dot, dash."""
    s = "".join(CYR.get(ch, ch) for ch in text.lower())
    return re.sub(r"[^a-z0-9._-]+", "-", s).strip("-") or "x"


def loc(obj):
    """Russian text of {ru, en}, English if there is no Russian."""
    if not obj:
        return ""
    if isinstance(obj, str):
        return obj
    return obj.get("ru") or obj.get("en") or ""


def esc(text):
    return html.escape(str(text), quote=True)


# ---- cards: the same rules as js/app.js -------------------------------------

def year_start(c):
    return c["year"] if c.get("year") is not None else c.get("yearFrom")


def year_end(c):
    return c["year"] if c.get("year") is not None else c.get("yearTo")


# 1900 and 1910 are not real dates: they stand for 1900-1910 and 1910-1918 (same table as APPROX_YEARS in js/app.js)
APPROX_YEARS = {1900: 1910, 1910: 1918}


def is_approx(c):
    return c.get("year") in APPROX_YEARS


def shown_end(c):
    return APPROX_YEARS[c["year"]] if is_approx(c) else year_end(c)


def year_label(c):
    if is_approx(c):
        return f'{c["year"]}–{APPROX_YEARS[c["year"]]}'
    if c.get("year") is not None:
        return ("ок. " if c.get("circa") else "") + str(c["year"])
    return f'{c.get("yearFrom")}–{c.get("yearTo")}'


def year_range(cards):
    lo = min(year_start(c) for c in cards)
    hi = max(shown_end(c) for c in cards)
    return str(lo) if lo == hi else f"{lo}–{hi}"


SERIES_DATA = {}  # data/series.json, filled by Site (series_name needs it in the module-level helpers)


def num_key(value):
    m = re.match(r"^(\d*)(.*)$", str(value if value is not None else 0))
    return (int(m.group(1) or 0), m.group(2))


def card_key(c):
    return (year_start(c), year_end(c), c.get("series") or 0, num_key(c.get("number")), c["id"])


def sid(c):
    if c.get("seriesId"):
        return c["seriesId"]
    return f'{c.get("publisher", "")}-{c["series"]}' if c.get("series") is not None else ""


def series_name(series_id):
    """Own name of a series (data/series.json "name"), Russian; '' if it has none. Takes a series id."""
    return loc((SERIES_DATA.get(series_id) or {}).get("name"))


def catalog_label(c):
    parts = []
    name = series_name(sid(c))
    if name:
        parts.append(name)
    elif c.get("series") is not None:
        parts.append(f'Серия {c["series"]}')
    if c.get("number") is not None:
        parts.append(f'#{c["number"]}')
    return ", ".join(parts)


def card_slug(cid):
    """File name of a postcard page. The same rule is in js/app.js (cardPageUrl): keep both in step."""
    return re.sub(r"[^a-z0-9._-]+", "-", cid.lower()).strip("-") or "x"


def panorama_of(site, c):
    """Link to a street-view panorama: the card's own, else the first of its tags that has one (as in app.js)."""
    for link in [c.get("panorama")] + [(site.tags.get(t) or {}).get("panorama") for t in c.get("tags", [])]:
        if isinstance(link, str) and re.match(r"https?://", link, re.I):
            return link
    return None


def coords_place_of(site, c):
    """The first tag of the card that has coordinates (it is shown on the map page), or None."""
    for t in c.get("tags", []):
        co = (site.tags.get(t) or {}).get("coords")
        if isinstance(co, dict) and isinstance(co.get("lat"), (int, float)) and isinstance(co.get("lng"), (int, float)):
            return t
    return None


class Site:
    def __init__(self, base):
        self.base = base if base.endswith("/") else base + "/"
        self.cards = load("postcards.json", [])
        self.tags = load("tags.json", {})
        self.periods = load("periods.json", {})
        self.publishers = load("publishers.json", {})
        self.series = load("series.json", {})
        SERIES_DATA.clear()
        SERIES_DATA.update(self.series)
        self.tag_types = load("tag-types.json", {})
        self.by_sid, self.by_tag, self.by_pub = {}, {}, {}
        for c in self.cards:
            self.by_sid.setdefault(sid(c), []).append(c)
            self.by_pub.setdefault(c.get("publisher", ""), []).append(c)
            for t in c.get("tags", []):
                if t in self.tags:
                    self.by_tag.setdefault(t, []).append(c)
        for lst in list(self.by_sid.values()) + list(self.by_tag.values()) + list(self.by_pub.values()):
            lst.sort(key=card_key)
        self.sitemap = []  # paths relative to the site root
        self.sitemap_images = {}  # path -> picture address (relative to the site root) for the image sitemap
        self.card_rel = {c["id"]: f'pages/card/{card_slug(c["id"])}.html' for c in self.cards}

    def pub_name(self, pid):
        return loc(self.publishers.get(pid)) or pid or "Издатель не указан"

    def same_of(self, tid):
        """Other names of the same place (tag "same", both ways, through a chain)."""
        adj = {}
        for a, t in self.tags.items():
            s = t.get("same", [])
            for b in ([s] if isinstance(s, str) else s):
                if b in self.tags and b != a:
                    adj.setdefault(a, set()).add(b)
                    adj.setdefault(b, set()).add(a)
        seen, stack = {tid}, [tid]
        while stack:
            for b in sorted(adj.get(stack.pop(), ())):
                if b not in seen:
                    seen.add(b)
                    stack.append(b)
        seen.discard(tid)
        return sorted(seen)

    def tag_name(self, tid):
        return loc(self.tags.get(tid)) or tid

    def pub_rel(self, pid):
        return f"pages/publisher/{slug(pid)}.html"

    def card_name(self, c):
        """(name, generic): the title, or 'Открытка, <publisher>' (ru) for postcards without a title."""
        title = loc(c.get("title"))
        if not title or title.lower() == "без названия":
            return f'Открытка, {self.pub_name(c.get("publisher", ""))}', True
        return title, False

    def series_title(self, lst):
        first = lst[0]
        label = series_name(sid(first)) or (f'Серия {first["series"]}' if first.get("series") is not None else year_range(lst))
        return self.pub_name(first.get("publisher", "")), label


def depth_prefix(rel_path):
    """'../' for every folder level of rel_path ('series/x.html' -> '../')."""
    return "../" * rel_path.count("/")


def thumb_grid(site, cards, up, to_card_page=False):
    """Grid of thumbnails. By default a card opens in the gallery (#/card/<id>); on the pages of postcards
    (to_card_page) it opens the static page of that postcard."""
    out = ['<div class="grid">']
    for c in cards:
        title = loc(c.get("title"))
        generic = not title or title.lower() == "без названия"
        alt = f'Открытка, {site.pub_name(c.get("publisher", ""))}, {year_label(c)}' if generic else title
        meta = " · ".join(x for x in (year_label(c), catalog_label(c)) if x)
        href = up + site.card_rel[c["id"]] if to_card_page else f'{up}#/card/{quote(c["id"], safe="")}'
        out.append(
            f'<div class="card"><a class="thumb" href="{esc(href)}" title="{esc(title or c["id"])}">'
            f'<span class="imgbox fill"><img loading="lazy" decoding="async" alt="{esc(alt)}" '
            f'src="{esc(up + "images/thumbs/" + quote(c["file"]))}"></span></a>'
            f'<div class="cap"><div class="cap-title">{esc(title or c["id"])}</div>'
            f'<div class="cap-meta">{esc(meta)}</div></div></div>')
    out.append("</div>")
    return "\n".join(out)


_sizes = {}


def image_size(rel):
    """(width, height) of an image under the site root, or None (Pillow is optional here)."""
    if rel not in _sizes:
        try:
            from PIL import Image
            with Image.open(ROOT / rel) as im:
                _sizes[rel] = im.size
        except Exception:
            _sizes[rel] = None
    return _sizes[rel]


def page(site, rel, title, description, body, og_image=None, crumbs=None, og_alt=None,
         ld_type="CollectionPage", ld_extra=None):
    """One complete HTML page. rel: path inside the site root, e.g. 'pages/series/kaplan-4.html'.
    og_image: picture path inside the site root (link previews); without it images/og.jpg is used.
    ld_type / ld_extra: the schema.org type of the page and extra fields of it (JSON-LD)."""
    up = depth_prefix(rel)
    url = site.base + quote(rel)
    full_title = f"{title} — {SITE_TITLE}" if title else SITE_TITLE
    image_rel = og_image or "images/og.jpg"
    image = site.base + quote(image_rel)
    size = image_size(image_rel)
    size_tags = (f'\n  <meta property="og:image:width" content="{size[0]}">'
                 f'\n  <meta property="og:image:height" content="{size[1]}">') if size else ""
    alt_tag = f'\n  <meta property="og:image:alt" content="{esc(og_alt)}">' if og_alt else ""
    main = {"@context": "https://schema.org", "@type": ld_type, "name": full_title, "url": url,
            "description": description, "inLanguage": "ru", "isPartOf": {"@type": "WebSite", "name": SITE_TITLE, "url": site.base}}
    main.update(ld_extra or {})
    ld = [main]
    if crumbs:
        items = [{"@type": "ListItem", "position": 1, "name": SITE_TITLE, "item": site.base}]
        for i, (name, path) in enumerate(crumbs, 2):
            items.append({"@type": "ListItem", "position": i, "name": name, "item": site.base + quote(path)})
        ld.append({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": items})
    ld_json = json.dumps(ld, ensure_ascii=False).replace("</", "<\\/")
    return f"""<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{esc(full_title)}</title>
  <meta name="description" content="{esc(description)}">
  <meta name="robots" content="index, follow">
  <meta name="theme-color" content="#f4efe6">
  <link rel="canonical" href="{esc(url)}">
  <link rel="icon" href="{up}icon.svg" type="image/svg+xml">
  <link rel="icon" href="{up}favicon.ico" sizes="48x48">
  <link rel="apple-touch-icon" href="{up}apple-touch-icon.png">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="{esc(SITE_TITLE)}">
  <meta property="og:title" content="{esc(full_title)}">
  <meta property="og:description" content="{esc(description)}">
  <meta property="og:url" content="{esc(url)}">
  <meta property="og:image" content="{esc(image)}">{size_tags}{alt_tag}
  <meta property="og:locale" content="ru_RU">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">{ld_json}</script>
  <link rel="stylesheet" href="{up}css/style.css?v={CSS_VERSION}">
{METRIKA_HEAD}</head>
<body>
{METRIKA_BODY}  <header class="site-header">
    <a class="brand" href="{up}#/">
      <span class="brand-title">{esc(SITE_TITLE)}</span>
      <span class="brand-sub">{esc(TAGLINE)}</span>
    </a>
    <nav class="nav">
      <a href="{up}#/gallery">Галерея</a>
      <a href="{up}pages/places.html">Места</a>
      <a href="{up}#/map">Карта</a>
      <a href="{up}pages/publishers.html">Издатели</a>
      <a href="{up}#/about">О проекте</a>
    </nav>
  </header>

  <main id="app">
{body}
  </main>

  <footer class="site-footer">
    <div class="footer-row">
      <div class="footer-brandbox">
        <p class="footer-brand">{esc(SITE_TITLE)}</p>
        <p class="footer-slogan">{esc(TAGLINE)}</p>
      </div>
    </div>
    <div class="footer-bottom">
      <p class="footer-copy">© {datetime.date.today().year} postcard-museum.by</p>
      <p class="footer-contact">Связаться: <a href="mailto:contact@postcard-museum.by">contact@postcard-museum.by</a></p>
    </div>
  </footer>
</body>
</html>
"""


def write(site, rel, text, image=None, image_title=""):
    """Writes a page and lists it in the sitemap. image: path of its picture (for the image sitemap)."""
    path = ROOT / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8", newline="\n")
    site.sitemap.append(rel)
    if image:
        site.sitemap_images[rel] = (image, image_title)


def paragraphs(text):
    """Text of a description: paragraphs are separated by an empty line (the same rule as on the site)."""
    return [p.strip() for p in re.split(r"\n\s*\n", text or "") if p.strip()]


def pub_info(site, pid):
    p = site.publishers.get(pid)
    return loc(p.get("info")) if isinstance(p, dict) else ""


LINK_RE = re.compile(r"\[([^\]]+)\]\((https?://[^)\s]+)\)")


def linkify(text):
    """Escapes the text and turns [label](https://address) into a link (the same rule as linkify() in app.js)."""
    out, last = [], 0
    for m in LINK_RE.finditer(text):
        out.append(esc(text[last:m.start()]))
        out.append(f'<a href="{esc(m.group(2))}" target="_blank" rel="noopener">{esc(m.group(1))}</a>')
        last = m.end()
    out.append(esc(text[last:]))
    return "".join(out)


def pub_sources(site, pid):
    p = site.publishers.get(pid)
    return [s for s in (p.get("sources") or []) if s] if isinstance(p, dict) else []


def pub_text_html(site, pid, indent="    ", cls=""):
    """The text about a publisher (all paragraphs) and its sources as HTML lines."""
    c = f' class="{cls}"' if cls else ""
    lines = [f"{indent}<p{c}>{linkify(p)}</p>" for p in paragraphs(pub_info(site, pid))]
    src = pub_sources(site, pid)
    if lines and src:
        lines.append(f"{indent}<h3>Источники</h3>")
        lines.append(f'{indent}<ol class="pub-sources">')
        lines += [f"{indent}  <li>{linkify(x)}</li>" for x in src]
        lines.append(f"{indent}</ol>")
    return lines


def crumbs_html(items):
    """items: [(text, href or None)]"""
    parts = [f'<a href="{esc(h)}">{esc(t)}</a>' if h else esc(t) for t, h in items]
    return '    <div class="eyebrow">' + " / ".join(parts) + "</div>"


def build_series(site, used):
    for s, lst in site.by_sid.items():
        if not s:
            continue
        pub, label = site.series_title(lst)
        pid = lst[0].get("publisher", "")
        name = slug(s)
        rel = f"pages/series/{name}.html"
        if rel in used:
            sys.exit(f"Two series give the same file name {rel}: {used[rel]} and {s}")
        used[rel] = s
        up = depth_prefix(rel)
        info = site.series.get(s, {})
        back = info.get("back")
        pub_crumb = [(pub, up + site.pub_rel(pid))] if pid else [(pub, None)]
        links = f'<a href="{esc(up + "#/series/" + quote(s, safe=""))}">Открыть серию в галерее</a>'
        if pid:
            links += f' · <a href="{esc(up + site.pub_rel(pid))}">Все серии издателя</a>'
        if pid and pub_info(site, pid):
            links += ' · <a href="#pub-about">Об издателе ↓</a>'
        parts = [crumbs_html([("Издатели", up + "pages/publishers.html")] + pub_crumb + [(label, None)]),
                 f"    <h1>{esc(pub)}</h1>",
                 f'    <p class="count">{esc(label)} · {esc(year_range(lst))} · Открыток: {len(lst)}</p>',
                 f"    <p>{links}</p>"]
        # Postcards first, then the back-side sample and the description (same order as the site's series page).
        parts.append("    <h2>Открытки серии</h2>")
        parts.append(thumb_grid(site, lst, up, to_card_page=True))
        if back:
            parts.append("    <h2>Пример оборотной стороны</h2>")
            bsize = image_size("images/backs/" + back)  # width/height reserve the space, so the page does not jump when the picture arrives
            bdims = f' width="{bsize[0]}" height="{bsize[1]}"' if bsize else ""
            parts.append(f'    <div class="back-sample"><img src="{esc(up + "images/backs/" + quote(back))}"{bdims} '
                         f'alt="Пример оборотной стороны: {esc(pub)}, {esc(label)}" loading="lazy" decoding="async"></div>')
        for para in paragraphs(loc(info.get("info"))):
            parts.append(f'    <p class="muted">{esc(para)}</p>')
        if pid and pub_info(site, pid):
            parts.append(f'    <h2 id="pub-about">Об издателе: {esc(pub)}</h2>')
            parts += pub_text_html(site, pid, cls="pub-about")
            parts.append(f'    <p><a href="{esc(up + "#/gallery?pub=" + quote(pid, safe=""))}">Все открытки издателя</a></p>')
        description = (f"Серия открыток Минска: {pub}, {label}. Пример оборотной стороны и все открытки серии "
                       f"({len(lst)}, {year_range(lst)}).")
        crumbs = [("Издатели", "pages/publishers.html")] + ([(pub, site.pub_rel(pid))] if pid else []) + [(label, rel)]
        write(site, rel, page(site, rel, f"{pub}, {label}", description, "\n".join(parts),
                              og_image="images/thumbs/" + lst[0]["file"], crumbs=crumbs))


def build_tags(site, used):
    for tid, lst in site.by_tag.items():
        name = slug(tid)
        rel = f"pages/place/{name}.html"
        if rel in used:
            sys.exit(f"Two places give the same file name {rel}: {used[rel]} and {tid}")
        used[rel] = tid
        up = depth_prefix(rel)
        tag = site.tags[tid]
        ttype = site.tag_types.get(tag.get("type"), {})
        type_name = loc(ttype.get("name")) or "Место"
        title = loc(tag)
        parts = [crumbs_html([("Места", up + "pages/places.html"), (title, None)]),
                 f"    <h1>{esc(title)}</h1>",
                 f'    <p class="count">{esc(type_name)} · {esc(year_range(lst))} · Открыток: {len(lst)}</p>',
                 f'    <p><a href="{esc(up + "#/tag/" + quote(tid, safe=""))}">Открыть в галерее</a></p>']
        same_links = []
        for sid_ in site.same_of(tid):
            if sid_ in site.by_tag:
                per = site.periods.get(site.tags[sid_].get("period")) or {}
                label = site.tag_name(sid_) + (f" ({loc(per.get('title'))})" if per else "")
                same_links.append(f'<a href="{esc(slug(sid_) + ".html")}">{esc(label)}</a>')
        if same_links:
            parts.append(f'    <p>Также известно как: {", ".join(same_links)}</p>')
        years = {}
        for c in lst:
            years.setdefault(year_label(c), []).append(c)
        if len(years) > 1:
            for y, group in years.items():
                parts.append(f"    <h2>{esc(y)}</h2>")
                parts.append(thumb_grid(site, group, up, to_card_page=True))
        else:
            parts.append(thumb_grid(site, lst, up, to_card_page=True))
        description = f"{title} на открытках Минска ({len(lst)} шт., {year_range(lst)}). Музей открыток Минска: как менялся город на открытках разных лет."
        write(site, rel, page(site, rel, title, description, "\n".join(parts),
                              og_image="images/thumbs/" + lst[0]["file"],
                              crumbs=[("Места", "pages/places.html"), (title, rel)]))


def build_places(site):
    rel = "pages/places.html"
    up = depth_prefix(rel)
    order = list(site.tag_types) + [None]
    groups = {}
    for tid in site.by_tag:
        t = site.tags[tid].get("type")
        groups.setdefault(t if t in site.tag_types else None, []).append(tid)
    parts = ["    <h1>Места на открытках</h1>",
             f'    <p class="count">Места города Минск: улицы, площади, здания. Всего мест: {len(site.by_tag)}</p>']
    for t in order:
        ids = groups.get(t)
        if not ids:
            continue
        ids.sort(key=lambda i: site.tag_name(i).lower())
        heading = loc(site.tag_types[t].get("title")) if t else "Прочее"
        parts.append(f"    <h2>{esc(heading)}</h2>")
        parts.append('    <ul class="plain">')
        for tid in ids:
            parts.append(f'      <li><a href="{esc("place/" + slug(tid) + ".html")}">{esc(site.tag_name(tid))}</a> '
                         f'<span class="n">{len(site.by_tag[tid])}</span></li>')
        parts.append("    </ul>")
    description = "Места Минска на открытках: улицы, площади, здания, религиозные объекты, по периодам."
    write(site, rel, page(site, rel, "Места на открытках", description, "\n".join(parts),
                          crumbs=[("Места", rel)]))


def build_publishers(site):
    rel = "pages/publishers.html"
    order = sorted((p for p in site.by_pub if p), key=lambda p: (min(year_start(c) for c in site.by_pub[p]), site.pub_name(p)))
    parts = ["    <h1>Издатели и серии</h1>",
             f'    <p class="count">Кто выпускал открытки Минска и в каких сериях. Издателей: {len(order)}, серий: {len([s for s in site.by_sid if s])}</p>']
    for p in order:
        cards = site.by_pub[p]
        href = "publisher/" + slug(p) + ".html"
        parts.append(f'    <h2><a href="{esc(href)}">{esc(site.pub_name(p))}</a></h2>')
        parts.append(f'    <p class="count">{esc(year_range(cards))} · Открыток: {len(cards)}</p>')
        for para in paragraphs(pub_info(site, p)):
            parts.append(f'    <p class="muted">{esc(para)}</p>')
        parts.append('    <ul class="plain">')
        for s in sorted({sid(c) for c in cards if sid(c)}, key=lambda s: card_key(site.by_sid[s][0])):
            lst = site.by_sid[s]
            _, label = site.series_title(lst)
            parts.append(f'      <li><a href="{esc("series/" + slug(s) + ".html")}">{esc(label)}</a> '
                         f'<span class="n">{esc(year_range(lst))} · {len(lst)}</span></li>')
        parts.append("    </ul>")
    description = "Издатели открыток Минска и их серии: кто выпускал открытки и в каком году. Музей открыток Минска."
    write(site, rel, page(site, rel, "Издатели и серии", description, "\n".join(parts),
                          crumbs=[("Издатели", rel)]))


def build_publisher_pages(site, used):
    """One page per publisher: the description (the optional "info" in data/publishers.json), then its series.
    A publisher without a description gets a page without that block; write the text later and run the script again."""
    for pid, cards in site.by_pub.items():
        if not pid:
            continue
        rel = site.pub_rel(pid)
        if rel in used:
            sys.exit(f"Two publishers give the same file name {rel}: {used[rel]} and {pid}")
        used[rel] = pid
        up = depth_prefix(rel)
        name = site.pub_name(pid)
        sids = sorted({sid(c) for c in cards if sid(c)}, key=lambda k: card_key(site.by_sid[k][0]))
        parts = [crumbs_html([("Издатели", up + "pages/publishers.html"), (name, None)]),
                 f"    <h1>{esc(name)}</h1>",
                 f'    <p class="count">{esc(year_range(cards))} · Серий: {len(sids)} · Открыток: {len(cards)}</p>',
                 f'    <p><a href="{esc(up + "#/gallery?pub=" + quote(pid, safe=""))}">Открыть в галерее</a></p>']
        info = pub_info(site, pid)
        parts += pub_text_html(site, pid, cls="pub-about")
        for k in sids:
            lst = site.by_sid[k]
            _, label = site.series_title(lst)
            years = year_range(lst)
            head = label if label.endswith(years) else f"{label} · {years}"
            parts.append(f'    <h2><a href="{esc(up + "pages/series/" + slug(k) + ".html")}">{esc(head)}</a> '
                         f'<span class="n">{len(lst)}</span></h2>')
            parts.append(thumb_grid(site, lst, up, to_card_page=True))
        description = (f"{name}: издатель открыток Минска, {year_range(cards)}. Серий: {len(sids)}, открыток: {len(cards)}."
                       + (" " + paragraphs(info)[0][:160] if info else ""))
        write(site, rel, page(site, rel, name, description, "\n".join(parts),
                              og_image="images/thumbs/" + cards[0]["file"],
                              crumbs=[("Издатели", "pages/publishers.html"), (name, rel)],
                              ld_extra={"about": {"@type": "Organization", "name": name}}))


def build_cards(site):
    """One page per postcard: the big picture, the facts, links to the series, the publisher and the places."""
    base_titles = {}
    for c in site.cards:
        name, generic = site.card_name(c)
        pub = site.pub_name(c.get("publisher", ""))
        base_titles[c["id"]] = f"{name}, {year_label(c)}" if generic else f"{name}, {pub}, {year_label(c)}"
    title_count = Counter(base_titles.values())
    for c in site.cards:
        rel = site.card_rel[c["id"]]
        up = depth_prefix(rel)
        pid = c.get("publisher", "")
        pub = site.pub_name(pid)
        name, generic = site.card_name(c)
        year = year_label(c)
        s = sid(c)
        lst = site.by_sid.get(s, [c]) if s else [c]
        series_label = site.series_title(lst)[1] if s else ""
        cat = catalog_label(c)
        # Title of the page: name, publisher, year. Where that is not unique (the same view in several series of one
        # publisher and year, or a postcard without a name) the series and number are added, the file id as the last resort.
        title = base_titles[c["id"]]
        if title_count[title] > 1:
            title = ", ".join([title] + [cat or c["id"]])
        places = [t for t in c.get("tags", []) if t in site.by_tag]
        place_names = [site.tag_name(t) for t in places]

        full = "images/full/" + c["file"]
        size = image_size(full)
        dims = f' width="{size[0]}" height="{size[1]}"' if size else ""
        series_rel = "pages/series/" + slug(s) + ".html" if s else ""
        crumbs = [("Издатели", up + "pages/publishers.html")]
        if pid:
            crumbs.append((pub, up + site.pub_rel(pid)))
        if s:
            crumbs.append((series_label, up + series_rel))
        crumbs.append((name, None))

        facts = [("Год", esc(year))]
        if pid:
            more = (f' · <a href="{esc(up + series_rel)}#pub-about">Об издателе</a>'
                    if s and pub_info(site, pid) else "")  # the text lives on the series page
            facts.append(("Издатель", f'<a href="{esc(up + site.pub_rel(pid))}">{esc(pub)}</a>{more}'))
        if s:
            what = series_label
            if (c.get("series") is not None or series_name(s)) and c.get("number") is not None:
                what += f', №{c["number"]}'
            facts.append(("Серия", f'<a href="{esc(up + series_rel)}">{esc(what)}</a>'))
        if c.get("number") is not None and c.get("series") is None:
            facts.append(("Номер", esc(c["number"])))
        if places:
            chips = " ".join(f'<a class="chip" href="{esc(up + "pages/place/" + slug(t) + ".html")}">{esc(site.tag_name(t))}</a>'
                             for t in places)
            facts.append(("Места", f'<span class="chips">{chips}</span>'))
        links = []
        pano = panorama_of(site, c)
        if pano:
            links.append(f'<a class="pano" href="{esc(pano)}" target="_blank" rel="noopener">Панорама</a>')
        cplace = coords_place_of(site, c)
        if cplace:
            links.append(f'<a href="{esc(up + "#/map?place=" + quote(cplace))}">На карте</a>')
        if links:
            facts.append(("Карта", " · ".join(links)))  # on phones style.css hides ".pano" (panoramas do not work there)
        dl = "\n".join(f"          <dt>{k}</dt><dd>{v}</dd>" for k, v in facts)

        alt = name if not generic else f"{name}, {year}"
        parts = [crumbs_html(crumbs),
                 f"    <h1>{esc(name)}</h1>",
                 '    <div class="cardpage">',
                 '      <div class="cp-figure">',
                 f'        <img src="{esc(up + "images/full/" + quote(c["file"]))}"{dims} alt="{esc(alt)}">',
                 "      </div>",
                 '      <div class="cp-side">',
                 f'        <dl class="cp-facts">\n{dl}\n        </dl>',
                 f'        <p><a class="cp-btn" href="{esc(up + "#/card/" + quote(c["id"], safe=""))}">Открыть в галерее</a></p>']
        i = lst.index(c) if c in lst else 0
        if s and len(lst) > 1:
            nav = []
            if i > 0:
                nav.append(f'<a rel="prev" href="{esc(up + site.card_rel[lst[i - 1]["id"]])}">← Предыдущая</a>')
            if i < len(lst) - 1:
                nav.append(f'<a rel="next" href="{esc(up + site.card_rel[lst[i + 1]["id"]])}">Следующая →</a>')
            parts.append(f'        <p class="cp-nav">{" ".join(nav)}</p>')
        parts += ["      </div>", "    </div>"]

        if s and len(lst) > 1:
            near = [x for x in lst[max(0, i - 3): i + 4] if x is not c][:6]
            parts.append(f'    <h2>Ещё из серии <span class="n"><a href="{esc(up + series_rel)}">все {len(lst)}</a></span></h2>')
            parts.append(thumb_grid(site, near, up, to_card_page=True))
        more = [t for t in places if len(site.by_tag[t]) > 1]
        if more:
            t = more[0]
            others = [x for x in site.by_tag[t] if x is not c]
            # one postcard of each other year first, so that the row is not six copies of the same year
            seen, pick = set(), []
            for x in others:
                if year_label(x) not in seen:
                    seen.add(year_label(x))
                    pick.append(x)
            pick = (pick + [x for x in others if x not in pick])[:6]
            parts.append(f'    <h2>Ещё: {esc(site.tag_name(t))} <span class="n">'
                         f'<a href="{esc(up + "pages/place/" + slug(t) + ".html")}">все {len(site.by_tag[t])}</a></span></h2>')
            parts.append(thumb_grid(site, pick, up, to_card_page=True))

        bits = [f"{name}." if not generic else "Открытка Минска.", f"{pub}, {year}."]
        if s and (c.get("series") is not None or series_name(s)):
            bits.append(f"{series_label}{', №' + str(c['number']) if c.get('number') is not None else ''}.")
        if place_names:
            bits.append("На открытке: " + ", ".join(place_names[:3]) + ".")
        description = " ".join(bits)

        extra = {"contentUrl": site.base + quote(full), "thumbnailUrl": site.base + "images/thumbs/" + quote(c["file"]),
                 "caption": name}
        if size:
            extra.update({"width": size[0], "height": size[1]})
        if pid:
            extra["publisher"] = {"@type": "Organization", "name": pub}
        if place_names:
            extra["contentLocation"] = {"@type": "Place", "name": place_names[0]}
        bc = [("Издатели", "pages/publishers.html")]
        if pid:
            bc.append((pub, site.pub_rel(pid)))
        if s:
            bc.append((series_label, series_rel))
        bc.append((name, rel))
        write(site, rel, page(site, rel, title, description, "\n".join(parts), og_image=full, og_alt=alt,
                              crumbs=bc, ld_type="ImageObject", ld_extra=extra), image=full, image_title=title)


def write_sitemap(site):
    mtime = (DATA / "postcards.json").stat().st_mtime
    last = datetime.date.fromtimestamp(mtime).isoformat()
    lines = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
             "  <url>", f"    <loc>{esc(site.base)}</loc>", f"    <lastmod>{last}</lastmod>",
             "    <changefreq>weekly</changefreq>", "    <priority>1.0</priority>", "  </url>"]

    def priority(rel):
        if rel in ("pages/places.html", "pages/publishers.html"):
            return "0.8"
        if rel.startswith("pages/publisher/") or rel.startswith("pages/series/"):
            return "0.7"
        if rel.startswith("pages/card/"):
            return "0.5"
        return "0.6"

    for rel in sorted(site.sitemap, key=lambda r: (r.count("/"), r.startswith("pages/card/"), r)):
        lines += ["  <url>", f"    <loc>{esc(site.base + quote(rel))}</loc>", f"    <lastmod>{last}</lastmod>",
                  f"    <priority>{priority(rel)}</priority>"]
        if rel in site.sitemap_images:
            image, image_title = site.sitemap_images[rel]
            lines += ["    <image:image>", f"      <image:loc>{esc(site.base + quote(image))}</image:loc>",
                      f"      <image:title>{esc(image_title)}</image:title>", "    </image:image>"]
        lines.append("  </url>")
    lines.append("</urlset>")
    (ROOT / "sitemap.xml").write_text("\n".join(lines) + "\n", encoding="utf-8", newline="\n")


def build_404(site):
    """404.html in the site root: the page a visitor sees for a broken address. It is not in sitemap.xml and not indexed.
    A <base> tag makes its links work from any address depth (the server shows it for /any/missing/path)."""
    body = "\n".join([
        "    <h1>Страница не найдена</h1>",
        '    <p class="count">Такого адреса нет: возможно, ссылка устарела или в ней опечатка.</p>',
        '    <ul class="plain">',
        '      <li><a href="#/">На главную</a></li>',
        '      <li><a href="#/gallery">Галерея</a></li>',
        '      <li><a href="pages/places.html">Места на открытках</a></li>',
        '      <li><a href="pages/publishers.html">Издатели и серии</a></li>',
        "    </ul>"])
    text = page(site, "404.html", "Страница не найдена", "Страница не найдена.", body)
    text = text.replace('<meta name="robots" content="index, follow">', '<meta name="robots" content="noindex">')
    text = re.sub(r'  <link rel="canonical"[^\n]*\n', "", text)
    base_path = urlparse(site.base).path or "/"
    text = text.replace("<head>\n", f'<head>\n  <base href="{esc(base_path)}">\n', 1)
    (ROOT / "404.html").write_text(text, encoding="utf-8", newline="\n")


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--base", default=DEFAULT_BASE, help="site address, default " + DEFAULT_BASE)
    args = ap.parse_args()

    site = Site(args.base)
    if not site.cards:
        sys.exit("data/postcards.json is empty or missing")
    if OUT.exists():
        shutil.rmtree(OUT)
    used = {}
    build_series(site, used)
    build_tags(site, used)
    build_places(site)
    build_publishers(site)
    build_publisher_pages(site, used)
    build_cards(site)
    build_404(site)
    write_sitemap(site)

    unused = [t for t in site.tags if t not in site.by_tag]
    print(f"Card pages:   {len(site.cards)}")
    print(f"Publisher pages: {sum(1 for r in used if '/publisher/' in r)}")
    print(f"Series pages: {sum(1 for r in used if '/series/' in r)}")
    print(f"Place pages:  {sum(1 for r in used if '/place/' in r)}  (places without cards are skipped: {len(unused)})")
    print(f"sitemap.xml:  {len(site.sitemap) + 1} addresses, base {site.base}")


if __name__ == "__main__":
    main()
