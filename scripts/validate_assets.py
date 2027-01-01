#!/usr/bin/env python3
"""Validate local assets referenced by the portfolio HTML and its stylesheets."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import re
import sys


class AssetParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.references = []

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        for attribute in ("src", "href", "poster"):
            value = values.get(attribute)
            if value:
                self.references.append((self.getpos(), tag, attribute, value))


def local_path(value):
    """Return a decoded local path, or None for external/inline destinations."""
    parsed = urlsplit(value.strip())
    if not value.strip() or parsed.scheme or parsed.netloc or value.startswith("//"):
        return None
    if value.startswith("#"):
        return None
    path = unquote(parsed.path)
    return path or None


def resolve_asset(root, value):
    path = local_path(value)
    if path is None:
        return None
    candidate = (root / path.lstrip("/")).resolve()
    base = root.resolve()
    try:
        candidate.relative_to(base)
    except ValueError:
        return ("", candidate, "path escapes repository root")
    return (path, candidate, "missing file" if not candidate.is_file() else "")


def validate_assets(html_path, root):
    source = html_path.read_text(encoding="utf-8")
    parser = AssetParser()
    parser.feed(source)
    parser.close()
    problems = []
    css_files = []
    seen = set()

    for position, tag, attribute, value in parser.references:
        resolved = resolve_asset(root, value)
        if resolved is None:
            continue
        path, candidate, error = resolved
        key = str(candidate)
        if key in seen:
            continue
        seen.add(key)
        if error:
            problems.append(f"{position[0]}:{position[1]} <{tag}> {attribute}={value!r}: {error}")
        elif candidate.suffix.lower() == ".css":
            css_files.append(candidate)

    css_url = re.compile(r"url\(\s*(['\"]?)(.*?)\1\s*\)", re.IGNORECASE)
    for css_file in css_files:
        css_text = css_file.read_text(encoding="utf-8")
        for match in css_url.finditer(css_text):
            value = match.group(2).strip()
            if not value or value.startswith("#"):
                continue
            parsed = urlsplit(value)
            if parsed.scheme or parsed.netloc or value.startswith("//"):
                continue
            path = local_path(value)
            if path is None:
                continue
            candidate = (css_file.parent / path).resolve()
            try:
                candidate.relative_to(root.resolve())
            except ValueError:
                error = "path escapes repository root"
            else:
                error = "missing file" if not candidate.is_file() else ""
            if error:
                line = css_text.count("\n", 0, match.start()) + 1
                problems.append(f"{css_file.relative_to(root)}:{line} url({value!r}): {error}")

    return problems


def main():
    html_path = Path(sys.argv[1] if len(sys.argv) > 1 else "index.html")
    root = Path(sys.argv[2] if len(sys.argv) > 2 else ".").resolve()
    problems = validate_assets(html_path, root)
    if problems:
        for problem in problems:
            print(f"FAIL: {problem}")
        raise SystemExit(1)
    print("PASS: all local HTML and stylesheet assets resolve within the repository")


if __name__ == "__main__":
    main()
