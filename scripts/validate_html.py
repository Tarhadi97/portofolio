#!/usr/bin/env python3
"""Static structural and security-baseline checks for the portfolio HTML."""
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
        self.duplicate_attributes = []
        self.html_lang = None
        self.title_text = []
        self.in_title = False
        self.viewport_meta = []
        self.meta_descriptions = []
        self.h1_text = []
        self.h1_count = 0
        self.in_h1 = False

    def handle_starttag(self, tag, attrs):
        names = [name for name, _ in attrs]
        duplicate_names = sorted(name for name, count in Counter(names).items() if count > 1)
        if duplicate_names:
            self.duplicate_attributes.append((self.getpos(), tag, duplicate_names))
        values = dict(attrs)

        if tag.lower() == "html":
            self.html_lang = (values.get("lang") or "").strip()

        element_id = values.get("id")
        if element_id:
            self.ids.append(element_id)

        href = values.get("href", "")
        if href.startswith("#") and len(href) > 1:
            self.fragments.append(href[1:])

        if tag.lower() == "a" and values.get("target", "").lower() == "_blank":
            rel = set((values.get("rel") or "").lower().split())
            if "noopener" not in rel:
                self.external_blank_links.append(self.getpos())

        if tag.lower() == "img" and "alt" not in values:
            self.images_missing_alt.append(self.getpos())

        if tag.lower() == "meta":
            if (values.get("http-equiv") or "").lower() == "content-security-policy":
                self.csp_policies.append(values.get("content") or "")
            if (values.get("name") or "").lower() == "viewport":
                self.viewport_meta.append(values.get("content") or "")
            if (values.get("name") or "").lower() == "description":
                self.meta_descriptions.append(values.get("content") or "")

        if tag.lower() == "title":
            self.in_title = True
        if tag.lower() == "h1":
            self.in_h1 = True
            self.h1_count += 1

    def handle_data(self, data):
        if self.in_title:
            self.title_text.append(data)
        if self.in_h1:
            self.h1_text.append(data)

    def handle_endtag(self, tag):
        if tag.lower() == "title":
            self.in_title = False
        if tag.lower() == "h1":
            self.in_h1 = False


def validate_csp(policies):
    """Enforce the documented CSP baseline and reject unreviewed directives."""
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

    expected = {
        "default-src": {"'none'"},
        "script-src": {"'self'"},
        # Inline styles are currently needed by documented runtime style mutations.
        "style-src": {"'self'", "'unsafe-inline'"},
        "img-src": {"'self'", "data:"},
        "base-uri": {"'none'"},
        "form-action": {"'none'"},
        "object-src": {"'none'"},
    }
    for name in sorted(set(directives) - set(expected)):
        problems.append(f"unexpected CSP directive: {name}")

    for name, allowed in expected.items():
        if directives.get(name) != allowed:
            problems.append(
                f"{name} must be exactly {' '.join(sorted(allowed))}; "
                f"found {' '.join(sorted(directives.get(name, set())))}"
            )
    return problems


def validate_html(source):
    parser = PortfolioParser()
    parser.feed(source)
    parser.close()

    counts = Counter(parser.ids)
    checks = {
        "duplicate HTML id attributes": sorted(key for key, count in counts.items() if count > 1),
        "fragment links without matching id": sorted(set(parser.fragments) - set(parser.ids)),
        "target=_blank links missing noopener": parser.external_blank_links,
        "img elements missing alt attributes": parser.images_missing_alt,
        "duplicate attributes": parser.duplicate_attributes,
        "Content Security Policy": validate_csp(parser.csp_policies),
    }
    if not parser.html_lang:
        checks["HTML language attribute"] = ["missing or empty lang on <html>"]
    if not "".join(parser.title_text).strip():
        checks["document title"] = ["missing or empty <title>"]
    if len(parser.viewport_meta) != 1 or not parser.viewport_meta[0].strip():
        checks["viewport metadata"] = ["expected exactly one non-empty viewport meta tag"]
    if len(parser.meta_descriptions) != 1 or not parser.meta_descriptions[0].strip():
        checks["meta description"] = ["expected exactly one non-empty description meta tag"]
    if parser.h1_count != 1 or not "".join(parser.h1_text).strip():
        checks["primary heading"] = ["expected exactly one non-empty <h1>"]
    if not re.search(r"<!doctype\s+html\s*>", source, re.IGNORECASE):
        checks["HTML5 doctype"] = ["missing HTML5 doctype"]
    return checks


def main():
    path = Path(sys.argv[1] if len(sys.argv) > 1 else "index.html")
    checks = validate_html(path.read_text(encoding="utf-8"))
    failed = False
    for label, problems in checks.items():
        if problems:
            failed = True
            print(f"FAIL: {label}: {problems}")
        else:
            print(f"PASS: {label}")
    if failed:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
