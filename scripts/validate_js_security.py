#!/usr/bin/env python3
"""Reject high-risk JavaScript DOM/code-execution sinks in portfolio source."""
from pathlib import Path
import re
import sys

# These patterns intentionally target executable sink syntax, not harmless
# occurrences in comments or documentation. Keep the rule set narrow and review
# every proposed exception rather than weakening the checks globally.
RULES = {
    "dynamic code execution (eval)": re.compile(r"\beval\s*\("),
    "dynamic function construction": re.compile(r"\bnew\s+Function\s*\("),
    "HTML string assignment": re.compile(r"\b(?:innerHTML|outerHTML)\s*="),
    "HTML string insertion": re.compile(r"\binsertAdjacentHTML\s*\("),
    "document.write": re.compile(r"\bdocument\.write(?:ln)?\s*\("),
}


def strip_comments(source):
    """Remove JS comments while preserving quoted strings and line positions."""
    token = re.compile(
        r"(?P<string>'(?:\\.|[^'\\])*'|\"(?:\\.|[^\"\\])*\"|`(?:\\.|[^`\\])*`)"
        r"|(?P<line>//[^\n]*)|(?P<block>/\*[\s\S]*?\*/)",
    )
    return token.sub(lambda match: match.group("string") or "", source)


def validate_source(source):
    scanned = strip_comments(source)
    findings = []
    for label, pattern in RULES.items():
        for match in pattern.finditer(scanned):
            line = scanned.count("\n", 0, match.start()) + 1
            findings.append(f"{line}: {label}")
    return findings


def main():
    paths = [Path(arg) for arg in sys.argv[1:]] or [Path("scripts/main.js")]
    failed = False
    for path in paths:
        findings = validate_source(path.read_text(encoding="utf-8"))
        if findings:
            failed = True
            for finding in findings:
                print(f"FAIL: {path}:{finding}")
        else:
            print(f"PASS: {path}: no prohibited dynamic-code or HTML-string sinks")
    if failed:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
