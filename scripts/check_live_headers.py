#!/usr/bin/env python3
"""Audit the public GitHub Pages response and its HTML security-policy fallback.

This is a diagnostic, not a penetration test. Platform-managed headers that
GitHub Pages does not expose are reported as warnings, not false CI failures.
"""
from __future__ import annotations

import re
import sys
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen


SECURITY_HEADERS = (
    "strict-transport-security",
    "content-security-policy",
    "x-content-type-options",
    "x-frame-options",
    "referrer-policy",
    "permissions-policy",
)


def _meta_content(html: str, name: str) -> str:
    """Return the content attribute for a matching CSP/referrer meta element."""
    for tag in re.findall(r"<meta\b[^>]*>", html, flags=re.IGNORECASE):
        if not re.search(
            r"\b(?:http-equiv|name)\s*=\s*(['\"])"
            + re.escape(name)
            + r"\1",
            tag,
            flags=re.IGNORECASE,
        ):
            continue
        match = re.search(
            r"\bcontent\s*=\s*(['\"])(.*?)\1",
            tag,
            flags=re.IGNORECASE | re.DOTALL,
        )
        if match:
            return match.group(2).strip()
    return ""


def audit_response(final_url: str, status: int, headers: dict[str, str], body: str) -> tuple[list[str], list[str]]:
    """Return (errors, warnings) for observable deployment security controls."""
    normalized = {key.lower(): value.strip() for key, value in headers.items()}
    errors: list[str] = []
    warnings: list[str] = []

    if not final_url.lower().startswith("https://"):
        errors.append(f"Final URL is not HTTPS: {final_url}")
    if status != 200:
        errors.append(f"Expected HTTP 200, received {status}")

    content_type = normalized.get("content-type", "").lower()
    if "text/html" not in content_type:
        errors.append(f"Expected text/html content type, received {content_type or 'missing'}")

    csp_header = normalized.get("content-security-policy", "")
    csp_meta = _meta_content(body, "content-security-policy")
    csp = csp_header or csp_meta
    if not csp:
        errors.append("No enforceable CSP response header or CSP meta policy was found")
    else:
        csp_lower = csp.lower()
        for directive in ("default-src 'none'", "script-src 'self'", "object-src 'none'"):
            if directive not in csp_lower:
                errors.append(f"CSP is missing required directive: {directive}")
        if csp_header:
            print("PASS: CSP is delivered as an HTTP response header")
        else:
            warnings.append("CSP is present only in HTML meta; response-header CSP is not configured/observable")

    if not normalized.get("strict-transport-security"):
        warnings.append("Strict-Transport-Security header is absent")
    if normalized.get("x-content-type-options", "").lower() != "nosniff":
        warnings.append("X-Content-Type-Options: nosniff is absent")
    frame_protection = normalized.get("x-frame-options", "").lower()
    if frame_protection not in {"deny", "sameorigin"} and "frame-ancestors" not in csp.lower():
        warnings.append("No X-Frame-Options or CSP frame-ancestors protection was observed")
    if not normalized.get("permissions-policy"):
        warnings.append("Permissions-Policy header is absent")

    referrer = normalized.get("referrer-policy") or _meta_content(body, "referrer")
    if not referrer:
        warnings.append("No Referrer-Policy response header or HTML meta policy was found")

    # Print only selected security headers; never dump cookies or unrelated headers.
    for name in SECURITY_HEADERS:
        value = normalized.get(name)
        if value:
            print(f"HEADER {name}: {value}")
    if csp_meta and not csp_header:
        print(f"META content-security-policy: {csp_meta}")
    if not normalized.get("referrer-policy") and referrer:
        print(f"META referrer: {referrer}")

    return errors, warnings


def main() -> int:
    url = sys.argv[1] if len(sys.argv) > 1 else "https://tarhadi97.github.io/portofolio/"
    request = Request(url, headers={"User-Agent": "portfolio-live-header-audit/1.0"})
    try:
        with urlopen(request, timeout=25) as response:
            status = response.status
            final_url = response.geturl()
            headers = dict(response.headers.items())
            body = response.read(1_000_000).decode("utf-8", errors="replace")
    except HTTPError as error:
        status = error.code
        final_url = error.geturl()
        headers = dict(error.headers.items()) if error.headers else {}
        body = error.read(1_000_000).decode("utf-8", errors="replace")
    except (URLError, TimeoutError) as error:
        print(f"FAIL: unable to retrieve live site: {error}", file=sys.stderr)
        return 1

    print(f"Live response: {status} {final_url}")
    errors, warnings = audit_response(final_url, status, headers, body)
    for warning in warnings:
        print(f"WARN: {warning}")
    for error in errors:
        print(f"FAIL: {error}", file=sys.stderr)
    if errors:
        return 1
    print(f"PASS: live response baseline valid; {len(warnings)} security-header warning(s).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
