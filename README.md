# Minsk Postcard Museum (Музей открыток Минска)

A static museum website of Minsk postcards (tagline: "More than just postcards"). Today it covers Minsk only, but the data and the code are built to support several cities. No database and no build step: HTML, CSS, JS and JSON data files.

Live site: https://www.postcard-museum.by/

## Quick start

Run this in the project folder:

```
python -m http.server
```

Then open `http://localhost:8000`.

Opening `index.html` by double click does not work: the browser blocks loading JSON files from disk. The site shows a hint about this if you try.

## Languages

The site UI and the data are bilingual (Russian and English). The code, the tools, the documentation and the commit messages are English only. Data titles are stored as `{ "ru": "...", "en": "..." }`.

## Features

- **Home (`#/`):** a counters row (postcards, series, publishers, places), four section tiles (gallery, places, publishers, random postcard; covers are picked randomly on every visit) and a "Recently added" strip. "Recently added" takes the series whose postcards are **last** in `postcards.json`, so always append new postcards at the end of the file. The gallery lives at `#/gallery`.
- **Search** in the header: matches place, publisher, series, title, year and number in both languages. Suggestions appear while typing (arrows and Enter work), the full result is at `#/search?q=...`. It needs no setup and is built from the same JSON files.
- **Random postcard:** a tile on the home page opens the viewer on a random postcard. You can browse the whole collection from there, and "Another random one" jumps to the next.
- **Publishers (`#/publishers`):** a card per publisher with years, number of series and postcards, and links to the series. Filter by period chips (from `data/periods.json`) and sort by year (default), alphabet or postcard count. The state is kept in the URL: `#/publishers?period=soviet&sort=count`. A long series list is collapsed (first 4 plus a "N more" button; change `PUB_CHIPS` in `app.js`).
- **Publisher description:** the optional `info` field in `data/publishers.json` (`{ru, en}`, paragraphs separated by an empty line) and the optional `sources` list (strings, shown as a numbered list; a link is written as `[text](https://address)`). It is shown as the block "About the publisher" on the page of each series of this publisher (below "About the series"): the full text on the left, the sources in a narrower column on the right (no folding). A link "About the publisher" with an anchor (`#/series/<id>?to=pub`, scrolls to the block) is on the series page header, in the postcard viewer, on the "Publishers" page and on the static postcard pages. It is not in breadcrumbs, the gallery, tag pages or search. The publisher card on the "Publishers" page shows only the link "About the publisher" (in the line with the counts), so all cards stay the same size. Publishers without `info` look as before. Edit it on the "Publishers" tab of `tools/texts.py`.
- **Gallery:** a thumbnail grid with filters by publisher and decade. While there is one city, its name is shown instead of a "City" dropdown; the dropdown appears automatically once the data has more than one city. Filters live in the URL (`#/gallery?city=minsk&pub=kaplan&decade=1900`), so links can be shared.
- **Publisher and series grouping:** the gallery shows blocks "publisher + series" separated by lines (a thick double line between publishers, a dashed line between series of one publisher). Blocks are ordered by the earliest postcard of the publisher, then by series number, then by year and number. Postcards without a series go last in the publisher block.
- **Portrait and landscape postcards:** thumbnails sit in square cells without cropping; the viewer fits the postcard to the screen on either side.
- **Viewer:** a click on a thumbnail opens the postcard large. Navigate with on-screen arrows, left and right keys, or swipe. Close with Esc, a click on the background, or the cross. Below the caption there are rows "More from this series" and "More: <first place of the postcard>".
- **Tags (places):** tags (street, building, object) are shown under a postcard. A click opens `#/tag/<id>`, where postcards are grouped by year and then by "publisher + series" blocks. A "View" switch offers "One list" (default, all postcards in one grid) or "By publishers and series" (`?view=grouped`). It combines with the period filter (`?period=soviet&view=grouped`).
- **Series page:** the series title (for example "Series 4") links to `#/series/<seriesId>`. It has a series information card (a back-side sample on the left, a description on the right) and all postcards of the series.
- **Postcard attributes:** the original scan name (`catalog`) and the location. Icons on the card: a picture icon links to a panorama (`panorama`, external link), a pin icon opens our "Map" page at this place (needs `coords`). Panoramas do not work on phones, so only the pin is kept there.
- **Places page (`#/places`):** all tags with postcard counts, grouped by type, split by city when there is more than one city, and split into period sections (`data/periods.json`) with tabs. A "Find a place" field searches all periods while you type. The period lives in the URL (`#/places?period=soviet`, `#/places?period=all`).
- **Map page (`#/map`):** places with coordinates (`coords`) on an OpenStreetMap map with a period filter. A click on a pin shows the name, the postcard count and thumbnails. The map needs internet for tiles; the Leaflet library itself is in `js/vendor/leaflet/` and loads only on this page. Upload this folder to the hosting.
- **About (`#/about`):** project description, plans, a non-commercial statement, acknowledgements and contacts. Texts are in `STRINGS` in `js/app.js` (keys `aboutP`, `aboutContact...`), in Russian and English. The "Acknowledgements and links" section lives in `data/thanks.json` (`items`: list points, `note`: the line under the list, each as `{ru, en}`). Edit it on the "Acknowledgements and links" tab of `tools/texts.py`. A link in a text is written as `[site name](https://address)`; only http(s) links are supported.
- **Footer:** site name and tagline on the left, links on the right, a contact address and a "© year" line. The address is in `index.html`, the footer texts are in `STRINGS`.
- **Loading:** a small spinner on every thumbnail, large image and back-side sample until the picture loads. The gallery and tag pages render in batches of about 60 postcards and load the next batch on scroll (with a "Show more" button as a fallback). Images are lazy-loaded.
- **Two languages:** RU and EN. The choice is remembered in the browser.
- **Approximate years:** "ca. 1898" and ranges such as "1900-1905".
- **Back sides** of postcards are not shown, except one sample per series.

## Folder structure

```
index.html             page, header and viewer window
css/style.css          styles
js/app.js              all site logic (one IIFE)
js/vendor/leaflet/     map library (local copy)
data/postcards.json    postcard list
data/cities.json       cities
data/series.json       series data: back-side sample, description, optional own name
data/thanks.json       acknowledgements and links for the About page
data/tags.json         tags (streets, buildings, objects); each has a city
data/tag-types.json    tag types: group titles on the Places page
data/periods.json      periods for the Places page: titles and year ranges
data/publishers.json   publishers (shared by all cities)
pages/                 generated static HTML pages for search engines
scans/                 original scans (not in git, not published)
images/full/           large versions for the viewer (generated, not in git)
images/thumbs/         gallery thumbnails (generated, not in git)
images/backs/          series back-side samples (generated, not in git)
images/og.jpg          link preview image
tools/import_scans.py  adds new scans to the data and rebuilds images and pages in one step
tools/make_images.py   builds images/ from scans/
tools/make_pages.py    builds pages/, 404.html and sitemap.xml
tools/check_data.py    data validation before upload
tools/editor.py        local editor of postcards, places and place types (writes postcards.json, tags.json; port 8001)
tools/texts.py         local editor of texts: series, publishers, acknowledgements (writes series.json, publishers.json, thanks.json; port 8002)
tools/editor_common.py code shared by both editors
```

## Adding postcards

### Quick way: `import_scans.py`

For scans named `YYYY-publisher-series.number` (for example `2007-belpost-1.05.jpg`; the series back-side sample is `2007-belpost-1.00-back.jpg`):

```
python tools/import_scans.py --dry-run     # show what would be added
python tools/import_scans.py               # import, then run make_images, make_pages and check_data
```

A scan with `+` at the end of the name (`2007-belpost-1.05+.jpg`) is a postcard borrowed from another collector: the `+` is dropped from the file name and `id`, and the record gets `"loan": true`. The site then shows `*` next to the year and the note "* Postcard from a private collection" in the postcard view (nowhere else, on purpose). If you add such a postcard by hand, add `"loan": true` yourself.

**Photographs.** Photos that are not publisher postcards (folder `1918. Фотографии`) are named `YYYY-photo-NN.jpg` (`1918-photo-02.jpg`). They get the publisher `photographs`, the series `photographs-YYYY`, no series number and no back sample.

**Replacing a scan.** Put the better scan next to the old one and add `_R` to its name: `2007-belpost-1.05_R.jpg` replaces `2007-belpost-1.05.jpg`. Use `+_R` (`1-14.1+_R.jpg`) if the new scan is from another collector. `import_scans.py` moves the old scan to `scans/_replaced/`, renames the new one (the name gets a `+` only for `+_R`), sets or removes `"loan": true` in the record accordingly, rebuilds `images/full` and `images/thumbs`, and lists the replaced ids. Titles, tags and other fields are kept. Upload the rebuilt images by hand. The postcard must already exist in `postcards.json`.

The script appends records for new scans to the end of `data/postcards.json` (title "Без названия", no tags), adds new series with their back-side sample to `data/series.json`, and does not touch existing records. The publisher is taken from the scan name token (the same token as before) or from the folder name. For a publisher it does not know it prints the exact option to pass: `--pub TOKEN=existing-id` or `--new-pub "TOKEN=id|Русское название|English name"`. Backups of changed data files go to `tools/backups/`. The manual steps below describe the same process and are needed only for unusual names.

### 1. Scans

1. Put the originals into `scans/`. Subfolders are allowed and handy, for example `scans/1900. Eljas Kaplan/1-4.5.jpg`.
2. The file name without extension must match the `file` field in `postcards.json` (`1-4.5.jpg` matches `1-4.5.tif`). The scan may have any extension: jpg, png, tif, bmp, webp. If the scan name contains Cyrillic (for example `1953_изогиз_01.jpg`), the script saves the images with a Latin name (`1953_izogiz_01.jpg`), and `file` in `postcards.json` must use that name. Names must be unique across all subfolders: if a name appears twice, the script skips the second file and warns.
3. Install Pillow once: `pip install pillow`.
4. Run `python tools/make_images.py`.

The script makes two versions of every scan: a large one (long side 1600 px) in `images/full/` and a thumbnail (400 px) in `images/thumbs/`. Already processed scans are skipped; add `--force` to redo everything. At the end the script lists scans that are missing from `postcards.json` and entries in `postcards.json` that have no scan.

There are no placeholders: a postcard without a picture is hidden in the gallery. Add to `postcards.json` only postcards whose scans exist.

**Back-side sample.** Put one scan with `00-back` in its name into the series folder (for example `1957_izogiz_00-back.jpg`). The script saves it to `images/backs/` (up to 1200 px) and does not treat it as a postcard. Back sides of other postcards are not shown on the site. To show the sample on the series page, list it in `data/series.json` (see below).

### 2. Entry in `data/postcards.json`

Exact year:

```json
{ "id": "0001", "file": "0001.jpg", "city": "minsk", "year": 1910, "publisher": "kaplan",
  "title": { "ru": "Захарьевская улица", "en": "Zakharievskaya Street" },
  "tags": ["zakharievskaya"] }
```

Approximate year (shown as "ca. 1898"):

```json
{ "id": "0002", "file": "0002.jpg", "city": "minsk", "year": 1898, "circa": true, "publisher": "kaplan",
  "title": { "ru": "...", "en": "..." }, "tags": [] }
```

Year range (shown as "1900-1905"):

```json
{ "id": "0003", "file": "0003.jpg", "city": "minsk", "yearFrom": 1900, "yearTo": 1905, "publisher": "kaplan",
  "title": { "ru": "...", "en": "..." }, "tags": [] }
```

Attributes of each postcard:

- `seriesId` defines the series of the postcard and the page the link leads to. Format `publisher-series`, for example `kaplan-4`; if the publisher has no series, `publisher-year`, for example `izogiz-1957`. All postcards of one series must share the same `seriesId`.
- `catalog` is the scan name without extension, as you named the file in your own catalog (for example `1-4.5` or `1953_изогиз_01`). The site does not show it, it is only stored in the data. `file` is always Latin.
- `panorama` (optional): a link to a panorama of the place (Yandex or Google), for example `"panorama": "https://yandex.by/maps/-/CXsnyK5n"`. If absent, there is no panorama icon.
- `coords` (optional): a point for the "Map" page, `{ "lat": 53.9006, "lng": 27.5590 }`. Enter it by hand in the editor, on the "Places" tab, in the "Coordinates" field (latitude and longitude separated by a comma; copy the point from Yandex or Google Maps). It does not depend on the panorama link. A place without `coords` does not appear on the map.
- **`panorama` on a tag.** For one and the same place (building, street) it is better to set the panorama once in `data/tags.json`, for example `"bank-gos": { ..., "panorama": "https://yandex.by/maps/-/CXsnyK5n" }`: it applies to all postcards with this tag. A `panorama` on the postcard itself wins; if a postcard has several tags with `panorama`, the first one in `tags` is used. The map icon of a postcard leads to the first tag with `coords`.

Catalog number (optional). In the file name `1-4.5` the first digit is the publisher, the second the series, the third the postcard number in the catalog. The site shows the series and the number, and postcards within a year are sorted by them:

```json
{ "id": "1-4.5", "file": "1-4.5.jpg", "city": "minsk", "year": 1900, "publisher": "kaplan", "series": 4, "number": 5,
  "title": { "ru": "...", "en": "..." }, "tags": [] }
```

Rules:

- `id` is unique. It is used for sorting.
- `file` always has the `.jpg` extension, because the script saves the result as jpg.
- `city`, `publisher` and the values in `tags` refer to keys in `cities.json`, `publishers.json` and `tags.json`. `city` is required.
- A tag belongs to one city, and a postcard's tags must come from its city (otherwise the console shows a warning).
- Titles are stored in two languages. If the needed language is missing, the site falls back to Russian, then English.
- A year range falls into every decade it touches, and the decade filter will find it.
- `number` may be a string: `73a`, `25-77-2`, or a publisher code of two numbers joined by a hyphen (Belpost: `357-23`, taken from the imprint on the back; scan `2023-belpost-1.357-23.jpg`). Sorting compares the leading number first, then the rest.
- **Append new postcards to the end of `postcards.json`** as plain text. The file order drives "Recently added". New postcards get the title "Untitled" ("Без названия") and empty tags until they are filled in. Do not rewrite the whole file with a script: the editor reformats old lines.

### 2a. Series: back-side sample and description

In `data/series.json` the key is the `seriesId`:

```json
"izogiz-1957": {
  "back": "1957_izogiz_00-back.jpg",
  "info": { "ru": "Описание серии", "en": "Series description" }
}
```

`back` is the picture name in `images/backs/`, `info` is optional text. The optional `name` (`{ru, en}`) is the own name of a series: where it is set, it replaces "Series N" in headings, captions, search and static pages. It is used by the publisher "Other publishers" (`misc`), which groups one-off small publishers (Zmena, Kavaler, Getman, ICC Rai, Monolog, Belarusian Collection): the real publisher is the series name, for example `"getman-1996-1": { "back": "...", "name": {"ru": "Getman", "en": "Getman"} }`. `name` is edited by hand (not in `tools/texts.py`). Without `info` the description column shows "More information about the series will appear later". Paragraphs in `info` are separated by an empty line (`\n\n`). `make_images.py` reminds you of back-side samples that are missing from `series.json`. Both fields can be edited on the "Series" tab of `tools/texts.py` (it also lists series without a description).

### 3. New tag

In `data/tags.json`:

```json
"gubernatorsky-sad": {
  "city": "minsk",
  "type": "object",
  "ru": "Губернаторский сад",
  "en": "Governor's Garden",
  "description": { "ru": "Необязательное описание", "en": "Optional description" }
}
```

The key (`gubernatorsky-sad`) is Latin without spaces and is used in the page URL. Valid `type` values are listed in `data/tag-types.json`. A tag with an unknown type goes to the "Other" group and the browser console shows a warning.

**One place under different names** (for example "City Theatre" before 1919 and "Kupala Theatre" later). Two optional tag fields:

- `"period": "pre-revolution"`: bind the tag to an era (an id from `data/periods.json`). On the Places page it is then visible only in the section of its era, even if you put it on a postcard of another era. Without `period` the tag appears in every era that has postcards.
- `"same": "theater-kupaly"`: link to another name of the same place (one id or a list). It is enough to write it on one side. The tag page shows a line "Also known as: ...".

Such a place gets a switch "Show postcards of other eras (+N)": off by default, when on it adds postcards of the linked names with a caption like "Kupala Theatre · 1958". Link to the enabled view: `#/tag/city-theater?same=1`.

If a tag with `period` is on a postcard of another era, `check_data.py` reports it in the "PLACE FROM ANOTHER PERIOD" section: most likely the tag or the year is wrong. Both fields can be edited in the editor, on the "Places" tab.

**New tag type.** Add to `data/tag-types.json`:

```json
"museum": {
  "title": { "ru": "Музеи", "en": "Museums" },
  "name": { "ru": "Музей", "en": "Museum" }
}
```

`title` is the group heading on the Places page, `name` is the label above the title on the tag page itself. The order of entries in the file defines the order of groups. Then set `"type": "museum"` on the tags you need. No code changes are needed. Tags that no postcard uses are not shown on the Places page.

### 3a. Periods

In `data/periods.json` each period is a `title` (in two languages) and the year bounds `from` and `to` (`null` means no bound):

```json
"soviet": { "title": { "ru": "Советский период", "en": "Soviet period" }, "from": 1918, "to": 1991 }
```

A postcard falls into a period if its years intersect the bounds; a postcard with a range spanning a bound appears in both sections. The order of entries defines the order of sections. If the file is missing, Places shows a single list.

### 4. New publisher

In `data/publishers.json`:

```json
"pub-d": { "ru": "Название издателя", "en": "Publisher name" }
```

Publishers are shared by all cities: one publisher can issue postcards of different cities.

### 5. New city

1. Add the city to `data/cities.json`:

```json
"vitebsk": { "ru": "Витебск", "en": "Vitebsk" }
```

2. Add the tags of this city to `data/tags.json` with `"city": "vitebsk"`, and the postcards to `data/postcards.json` with `"city": "vitebsk"`.
3. The "City" selector in the gallery appears by itself once the data has postcards of several cities. Scans can be organized in city folders, for example `scans/Vitebsk/1905. Publisher/`. File names must stay unique.

### 6. Data check

The main command is `python tools/check_data.py`. It shows errors (unknown tag or publisher, missing image, duplicate `id`, broken JSON, `app.js` syntax; exit code 1 on errors) and a list of what is not filled in yet: postcards without a title or tags, series without a back-side sample, places without `panorama` or `coords`, scans missing from `postcards.json`, and the series with the most gaps (`--series` shows all, `--quiet` only errors and totals). Run it before every upload.

Also open the site and the browser console (F12). The console shows a warning with the postcard number if the city, tag or publisher is unknown, the postcard has no city or year, or a tag belongs to another city.

## Publishing

**SEO.** `index.html` has the page description, the canonical address `https://www.postcard-museum.by/`, link preview tags (Open Graph, `images/og.jpg` 1200x630) and JSON-LD markup. `robots.txt` and `sitemap.xml` are in the root. Search engines do not index `#` addresses, so series, publishers, places and every postcard have regular HTML pages in `pages/`. They are built by `python tools/make_pages.py` (it also updates `sitemap.xml`): run it after every change to the data, texts or tagline. The "Copy link" button in the viewer gives the address of such a page (`pages/card/<id>.html`), and messengers show the picture and the title for it. The page title and description change on navigation (`setPageMeta` in `app.js`).

**404 page.** `404.html` in the root is built by `make_pages.py` (not indexed, not in the sitemap). The hosting (nginx) must be told to show it for missing addresses; if the hosting panel has an "error pages" setting, point 404 to `/404.html`.

**Cache.** After editing CSS or JS, bump `?v=` in `index.html` and keep `CSS_VERSION` in `tools/make_pages.py` equal to it.

**Before each push:** run `python tools/make_pages.py` and `python tools/check_data.py`.

**Automatic deploy.** A push to `main` triggers GitHub Actions (`.github/workflows/deploy.yml`), which uploads the changed site files (code, data, `pages/`) to the hosting over SFTP and deletes the removed ones. The hosting credentials are stored only in GitHub repository secrets: `SFTP_HOST`, `SFTP_PORT`, `SFTP_USER`, `SFTP_PASSWORD`, `SFTP_PATH`. The workflow can also be started by hand (Actions, Run workflow) to upload all site files from git.

**What is not in git and not deployed automatically:**

- `scans/` and `do-not-upload/`: private, never published.
- `images/full`, `images/thumbs`, `images/backs`: generated from `scans/` by `python tools/make_images.py` and uploaded to the hosting by hand. On a new computer, restore `scans/` from your backup and regenerate them.

**What is in git but not uploaded to the hosting:** `tools/`, `.github/`, `README.md`.

## Contributing

- Commit messages, branch names and PR titles: English, short, imperative mood (for example, `Add 12 postcards from series X`).
- All files (code, comments, documentation) are kept in English. Only site content (UI strings and data titles) is bilingual.
- Do not rewrite the history of `main` and do not force push.
- Never put passwords or keys into files or commits; use GitHub Secrets.
- `tools/editor.py` writes to `postcards.json` and `tags.json`; `tools/texts.py` writes to `series.json`, `publishers.json` and `thanks.json`. They are independent and can run at the same time. Close the one that owns a file while editing it by hand.

## Known gaps
