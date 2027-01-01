#!/usr/bin/env python3
"""Validate inline JavaScript syntax with Node.js."""
from html.parser import HTMLParser
from pathlib import Path
import subprocess
import sys
import tempfile


class InlineScriptParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.scripts = []
        self._current = None
        self._attrs = {}

    def handle_starttag(self, tag, attrs):
        if tag.lower() == "script":
            self._attrs = dict(attrs)
            self._current = []

    def handle_data(self, data):
        if self._current is not None:
            self._current.append(data)

    def handle_endtag(self, tag):
        if tag.lower() == "script" and self._current is not None:
            if not self._attrs.get("src"):
                self.scripts.append("".join(self._current))
            self._current = None
            self._attrs = {}


def main():
    html_path = Path(sys.argv[1] if len(sys.argv) > 1 else "index.html")
    parser = InlineScriptParser()
    parser.feed(html_path.read_text(encoding="utf-8"))
    parser.close()

    if not parser.scripts:
        print("PASS: no inline JavaScript blocks to validate")
        return

    for index, source in enumerate(parser.scripts, start=1):
        with tempfile.NamedTemporaryFile(
            mode="w", encoding="utf-8", suffix=".js"
        ) as temp:
            temp.write(source)
            temp.flush()
            result = subprocess.run(
                ["node", "--check", temp.name],
                text=True,
                capture_output=True,
                check=False,
            )
        if result.returncode:
            print(f"FAIL: inline JavaScript block {index}")
            if result.stdout:
                print(result.stdout, end="")
            if result.stderr:
                print(result.stderr, end="")
            raise SystemExit(result.returncode)

    print(f"PASS: JavaScript syntax in {len(parser.scripts)} inline block(s)")


if __name__ == "__main__":
    main()
