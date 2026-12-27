# Y2K-Blog-Templates · Y2K Blog Atlas

[简体中文](README.md) · English

Five original personal weblog layouts inspired by 1999–2005 web design. Each is one standalone HTML file with inline CSS and JavaScript and static demo articles. No build tooling, frameworks, external fonts, CDN, tracking or audio assets.

[Open the template gallery](index.html)

| Template | Design | File |
|---|---|---|
| Aqua Index | Liquid aqua plastic, chrome and a three-column portal | [aqua.html](templates/aqua.html) |
| Desk 2004 | Desktop windows, file list and taskbar | [desktop.html](templates/desktop.html) |
| Null Signal | CRT terminal, neon traces and compact logs | [terminal.html](templates/terminal.html) |
| Peach Byte | Pastel stationery, journal scraps and stickers | [diary.html](templates/diary.html) |
| Static Press | Magazine cover, bold typography, halftone and columns | [zine.html](templates/zine.html) |

The gallery shows live miniatures of actual pages and lets you open, download or copy source for each template. Example posts, personas, institutions and dates are fictional, not real records. There are no fake live visitor counters or actual account/system data.

## Local preview

Open `index.html` or an individual template directly. One-click source copying requires HTTP(S); run a local static server instead:

```bash
python -m http.server 8000
```

Open http://127.0.0.1:8000/. No install required.

## Customize for your own blog

1. Download a template, place it in your site's folder and rename it `index.html`.
2. Edit the `<title>`, meta description, masthead, author and introduction. Set the correct HTML document language.
3. Edit each `article[data-card]` (title, date, category and excerpt), the corresponding `article[data-article]` and archive list. Each link `href="#post-id"` must match a unique `id="post-id"` on the full article; update next-post links too.
4. Category buttons use `data-tag-filter` matching `data-tag` on each card. Add or remove matching categories when content changes. Search filters the static card text locally.
5. Replace or remove “Template gallery / Gallery” links (the original `../index.html` points back to this collection).
6. Adjust the theme CSS; keep the base rules for interaction and accessibility, including the skip link, visible focus, article semantics and live result count.
7. Hash routing supports direct article links and browser history. Without JavaScript, the static full articles and their links remain readable, while search and filters require JS. There is no backend, comment service, analytics, database or CMS.

## GitHub Pages

Publish these files at the root of a branch. In Settings → Pages → Deploy from a branch, choose `main` / `/(root)`. All resources and article links use relative paths or page hashes, so project subpaths are supported. If using one downloaded page as another site, update its gallery return link.

## Reuse and privacy

All sample content, CSS visuals and interfaces are original fictional demonstration material; there are no bundled third-party images, audio or services. You control your own domain, article content and publication. Maintain the static source directly for a small blog, or migrate the article markup to your own static site generator for a larger archive.

## Tests

Run `python tests/check_site.py` at repository root for HTML, relative links, article/archive and category consistency checks. Optionally run `node tests/check_behavior.js` with Node.js to check routing and filtering in a synthetic DOM. These checks do not replace real browser layout testing. Recommended browser validation: open each template at desktop and mobile widths, search for a missing term, clear the filter, select a tag, read a post, and check forward/back navigation. No third-party site requests are needed.
