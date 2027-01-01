#!/usr/bin/env python3
"""Lightweight static checks for the standalone portfolio HTML."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
import re
import sys


class PortfolioParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = []
        self.fragments = []
        self.external_blank_links = []
        self.images_missing_alt = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        element_id = attrs.get("id")
        if element_id:
            self.ids.append(element_id)

        href = attrs.get("href", "")
        if href.startswith("#") and len(href) > 1:
            self.fragments.append(href[1:])

        if tag == "a" and attrs.get("target", "").lower() == "_blank":
            rel = set((attrs.get("rel") or "").lower().split())
            if not {"noopener", "noreferrer"}.intersection(rel):
                self.external_blank_links.append(self.getpos())

        if tag == "img" and "alt" not in attrs:
            self.images_missing_alt.append(self.getpos())


def main():
    path = Path(sys.argv[1] if len(sys.argv) > 1 else "index.html")
    source = path.read_text(encoding="utf-8")
    parser = PortfolioParser()
    parser.feed(source)
    parser.close()

    counts = Counter(parser.ids)
    duplicates = sorted(key for key, count in counts.items() if count > 1)
    missing_fragments = sorted(set(parser.fragments) - set(parser.ids))

    checks = {
        "duplicate HTML id attributes": duplicates,
        "fragment links without matching id": missing_fragments,
        "target=_blank links missing noopener/noreferrer": parser.external_blank_links,
        "img elements missing alt attributes": parser.images_missing_alt,
    }

    failed = False
    for label, problems in checks.items():
        if problems:
            failed = True
            print(f"FAIL: {label}: {problems}")
        else:
            print(f"PASS: {label}")

    if not re.search(r"<!doctype\\s+html\\s*>", source, re.IGNORECASE):
        failed = True
        print("FAIL: missing HTML5 doctype")
    else:
        print("PASS: HTML5 doctype")

    if failed:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
