"""Dependency-free static checks for the Y2K Blog Atlas gallery and templates."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import re

ROOT = Path(__file__).resolve().parents[1]
TEMPLATES = sorted((ROOT / "templates").glob("*.html"))

class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids, self.links, self.sources, self.cards, self.articles, self.tags = [], [], [], [], [], []

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if "id" in d:
            self.ids.append(d["id"])
        if "href" in d:
            self.links.append(d["href"])
        if d.get("src"):
            self.sources.append(d["src"])
        if "data-card" in d:
            self.cards.append(d["data-tag"])
        if "data-article" in d:
            self.articles.append(d["id"])
        if "data-tag-filter" in d:
            self.tags.append(d["data-tag-filter"])

def parse(file):
    page = Page()
    page.feed(file.read_text(encoding="utf-8"))
    assert len(page.ids) == len(set(page.ids)), f"Duplicate ID: {file}"
    for link in page.links + page.sources:
        uri = urlsplit(link)
        assert not uri.scheme and not uri.netloc, f"External link: {file}: {link}"
        if uri.path:
            target = (file.parent / uri.path).resolve()
            assert target.is_relative_to(ROOT), f"Escapes project: {link}"
            assert target.exists(), f"Broken relative link: {file}: {link}"
        elif uri.fragment:
            assert uri.fragment in page.ids, f"Missing fragment: {file}: {link}"
    return page

assert len(TEMPLATES) == 5
gallery = parse(ROOT / "index.html")
for file in TEMPLATES:
    page = parse(file)
    assert len(page.cards) == len(page.articles) == 3
    assert set(page.cards) == set(page.tags) - {""}
    for article in page.articles:
        assert page.links.count(f"#{article}") >= 2
    path = file.relative_to(ROOT).as_posix()
    assert path in gallery.sources and gallery.links.count(path) >= 2
    print(f"PASS: {path}")
print("PASS: gallery links and 15 article/archives, tags and local paths")
