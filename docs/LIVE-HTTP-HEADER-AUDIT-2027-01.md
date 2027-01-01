# Live HTTP Security Header Audit

**Audit snapshot:** 2027-01-01 16:09 UTC  
**Target:** `https://tarhadi97.github.io/portofolio/`  
**Observed response:** HTTP 200, final URL remained HTTPS  
**Method:** Python standard-library HTTP request from the GitHub Actions runner. Only selected response headers were printed; cookies and unrelated headers were not dumped.

## Observed result

| Control | Live result | Assessment |
|---|---|---|
| HTTPS | Final URL is HTTPS | Pass |
| HTTP status | 200 | Pass |
| HSTS | `Strict-Transport-Security: max-age=31556952` | Pass |
| Content Security Policy | Present in HTML meta only | Warning |
| X-Content-Type-Options | Missing | Warning |
| Framing protection | No `X-Frame-Options` and no `frame-ancestors` in the policy | Warning |
| Referrer Policy | HTML meta: `strict-origin-when-cross-origin` | Present, but not an HTTP response header |
| Permissions Policy | Missing | Warning |
| Content type | `text/html` | Pass |

The HTML meta CSP observed at the time of the audit was:

```text
default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; form-action 'none'; object-src 'none'
```

## Interpretation

1. **HSTS is already delivered by the hosting platform.** The observed one-year max-age enforces HTTPS for browsers that have received the policy.
2. **The CSP is currently meta-delivered, not response-header-delivered.** It still provides browser policy enforcement for supported directives, but a meta CSP cannot provide every response-header capability. In particular, `frame-ancestors` is not supported in a CSP meta element.
3. **The missing headers are hosting-layer controls.** This repository is hosted on the shared `github.io` GitHub Pages domain. The repository cannot set arbitrary HTTP response headers through HTML, JavaScript, a `.htaccess` file, or a GitHub Pages workflow.
4. **Do not add misleading meta substitutes.** A meta tag cannot reliably replace `X-Content-Type-Options`, `X-Frame-Options`, or all Permissions Policy response-header behavior.

## Recommended next steps

- Keep the restrictive HTML meta CSP and test it in browsers whenever frontend resources or behavior change.
- Keep the meta Referrer Policy as a fallback.
- If response-header CSP, framing controls, `nosniff`, and Permissions Policy are required, move behind a hosting layer that supports custom response headers (for example, a custom domain behind a configurable CDN/reverse proxy, or a static host with header configuration).
- If changing hosting, first reproduce the GitHub Pages project-path behavior and verify the full site, assets, and WASM artifact before switching DNS or publishing.
- Re-run the automated live audit after any hosting or DNS change.

## Scope and limitations

This is a point-in-time observation of the public home-page response, not a full security assessment. It does not test every route, browser, TLS configuration, DNS path, cache behavior, or application vulnerability. Header presence also does not prove that the application is secure. No hosting migration or DNS change is performed by this audit.

## Automation

The repository now contains `scripts/check_live_headers.py` and unit tests in `scripts/test_live_headers.py`. Quality Checks run a read-only audit against the currently published site. The deployment workflow also runs the audit after a future deployment to `main`.

The audit intentionally treats hosting-managed header gaps as warnings rather than failing CI. It fails on fundamental deployment regressions such as a non-HTTPS final URL, non-200 response, non-HTML content type, or missing/weak baseline CSP.
