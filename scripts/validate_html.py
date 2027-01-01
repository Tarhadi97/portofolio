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
        self.csp_policies = []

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

        if tag == "meta" and (attrs.get("http-equiv") or "").lower() == "content-security-policy":
            self.csp_policies.append(attrs.get("content") or "")


def validate_csp(policies):
    """Enforce the documented CSP baseline without weakening script restrictions."""
    problems = []
    if len(policies) != 1:
        return [f"expected exactly one CSP meta policy, found {len(policies)}"]

    directives = {}
    for item in policies[0].split(";"):
        tokens = item.strip().split()
        if not tokens:
            continue
        name = tokens[0].lower()
        if name in directives:
            problems.append(f"duplicate CSP directive: {name}")
        directives[name] = {token.lower() for token in tokens[1:]}

    if "'none'" not in directives.get("default-src", set()):
        problems.append("default-src must contain 'none'")

    script_sources = directives.get("script-src", set())
    if "'self'" not in script_sources:
        problems.append("script-src must contain 'self'")
    if script_sources.intersection({"'unsafe-inline'", "'unsafe-eval'", "*"}):
        problems.append("script-src must not contain unsafe-inline, unsafe-eval, or wildcard sources")

    # Inline styles are currently needed by documented runtime style mutations.
    style_sources = directives.get("style-src", set())
    if "'self'" not in style_sources or "'unsafe-inline'" not in style_sources:
        problems.append("style-src must retain 'self' and the currently required 'unsafe-inline' allowance")
    if style_sources.intersection({"'unsafe-eval'", "*"}):
        problems.append("style-src must not contain unsafe-eval or wildcard sources")

    if "object-src" in directives and "'none'" not in directives["object-src"]:
        problems.append("object-src, when present, must be 'none'")
    if "base-uri" in directives and "'none'" not in directives["base-uri"]:
        problems.append("base-uri, when present, must be 'none'")

    return problems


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
        "Content Security Policy": validate_csp(parser.csp_policies),
    }

    failed = False
    for label, problems in checks.items():
        if problems:
            failed = True
            print(f"FAIL: {label}: {problems}")
        else:
            print(f"PASS: {label}")

    if not re.search(r"<!doctype\s+html\s*>", source, re.IGNORECASE):
        failed = True
        print("FAIL: missing HTML5 doctype")
    else:
        print("PASS: HTML5 doctype")

    if failed:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
