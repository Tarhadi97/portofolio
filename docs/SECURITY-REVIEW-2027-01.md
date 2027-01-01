# Portfolio Security Review

**Review date:** 2027-01-02  
**Reviewed baseline revision:** `8b1f32f3b718dffde571d72ce0d519a9a7568bb6ad59b3c2089782f3157fd07b`  
**Follow-up review:** main after PR #58, 2027-01-02  
**Scope:** source and CI review of the portfolio repository. This is not a penetration test, hosting-header audit, or security certification.

## Executive summary

The portfolio uses same-origin application JavaScript and CSS. Its documented Content Security Policy blocks inline executable scripts, while allowing inline styles for compatibility with runtime style changes. CI now includes HTML/CSP validation, asset checks, a targeted JavaScript dangerous-sink guard, reproducible browser-test dependencies, and browser smoke tests on Chromium, Firefox, and WebKit.

The baseline workflows after PR #56 passed. PR #58 subsequently added a read-only live HTTP response audit to Quality and post-deployment verification. The post-merge Quality and Deploy workflows passed; the post-merge Browser workflow also passed on Chromium, Firefox, and WebKit. These results demonstrate that configured checks completed; they do not establish that the site is vulnerability-free.

## Findings and controls

### 1. Content Security Policy

The policy in `index.html` includes:

```text
default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; form-action 'none'; object-src 'none'
```

- `script-src 'self'` permits same-origin scripts and does not permit inline executable scripts.
- `style-src 'self' 'unsafe-inline'` permits same-origin stylesheets and inline styles.
- `object-src 'none'` blocks plugin-based embedded content.
- The page loads its application code from `scripts/main.js`. Its JSON-LD block is structured data, not application JavaScript.

Runtime code writes style properties for modal scroll locking, temporary clipboard fallback positioning, and visual effects. Removing `'unsafe-inline'` from `style-src` without redesigning those behaviors may break functionality.

**Live response-header follow-up (PR #58):** the live audit observed HTTPS, HTTP 200, `text/html`, and `Strict-Transport-Security: max-age=31556952`. CSP and `strict-origin-when-cross-origin` referrer policy were present as HTML meta directives, not response headers. `X-Content-Type-Options`, `X-Frame-Options`/CSP `frame-ancestors`, and `Permissions-Policy` response headers were absent. A meta CSP does not replace response-header controls. GitHub Pages does not provide repository-level arbitrary response-header configuration; adding these controls requires hosting or an edge layer with configurable headers. No hosting migration or DNS change has been made.

### 2. Third-party dependencies and reproducibility

The page's application JavaScript and stylesheet are same-origin. The browser-test toolchain is separate and uses npm dependencies pinned in `package.json` and `package-lock.json`. CI installs them with `npm ci`.

The lockfile makes the tested npm dependency graph reproducible within the supported npm/Node environment. It does not mean the site itself loads Playwright or axe-core in visitors' browsers.

**Remaining work:** review dependency advisories and updates through the normal dependency-maintenance process. Do not treat a successful install as a vulnerability audit.

### 3. JavaScript DOM sinks

The targeted guard in `scripts/validate_js_security.py` rejects selected patterns:
- `eval(...)` and `new Function(...)`
- assignments to `innerHTML` or `outerHTML`
- `insertAdjacentHTML(...)`
- `document.write(...)` and `document.writeln(...)`

The scanner blanks comments and single/double-quoted strings before matching. It is deliberately narrow and is not a full JavaScript parser. Template literals, alternate APIs, obfuscation, and unsafe URL/data flows are not comprehensively analyzed.

**Recommendation:** continue using `textContent` and explicit DOM APIs for visitor-facing data. Review URL construction and any future untrusted input separately.

### 4. New-tab links

Reviewed email-provider links using `target="_blank"` include `rel="noopener"`.

**Recommendation:** preserve `noopener` for new-tab links. Add `noreferrer` only when suppressing referrer information is intended.

### 5. Public contact data and embedded assets

Contact details and any data decoded by frontend code are public to visitors. Base64 or other encoding is reversible and is not encryption. The embedded WeChat QR image is also publicly retrievable as part of the page source.

**Remaining work:** confirm the original source and licensing/provenance of the QR asset. Never place credentials, API keys, access tokens, or private information in static frontend code.

### 6. Rust/WebAssembly module

The Rust module is a demonstration byte-filter/checksum utility, not an encryption implementation. Its rolling checksum is non-cryptographic. The legacy API uses a shared mutable global buffer and is non-reentrant; callers must serialize access. The v2 API uses caller-owned memory but remains an `unsafe` FFI function whose pointer validity and exclusive access requirements must be honored by the caller.

The module is built and published by CI, but the portfolio page does not currently load or call it. Deployment of a WASM artifact is not evidence of runtime integration.

The volatile overwrite routine is best-effort and does not guarantee erasure of every copy of data.

### 7. Browser and accessibility regression tests

Browser smoke tests run on Chromium, Firefox, and WebKit. They cover selected page behavior, project-subpath asset loading, language persistence, reduced motion, navigation, dialogs, clipboard fallbacks, keyboard focus behavior, and automated accessibility checks.

**Limitations:** automated checks cannot establish complete keyboard, screen-reader, assistive-technology, privacy, or browser-compatibility correctness. Manual checks remain necessary.

## Validation evidence

Post-merge main-branch workflows after PR #56 (baseline revision `8b1f32f3...`):

- Quality: [run 53160507504](https://github.com/Tarhadi97/portofolio/actions/runs/53160507504) — success.
- Browser: [run 53160507532](https://github.com/Tarhadi97/portofolio/actions/runs/53160507532) — success.
- Deployment: [run 53160507488](https://github.com/Tarhadi97/portofolio/actions/runs/53160507488) — success.

Post-merge workflows after PR #58:

- Quality: [run 53164416639](https://github.com/Tarhadi97/portofolio/actions/runs/53164416639) — success.
- Browser: [run 53164416624](https://github.com/Tarhadi97/portofolio/actions/runs/53164416624) — success on Chromium, Firefox, and WebKit.
- Deployment and published-site verification: [run 53164416611](https://github.com/Tarhadi97/portofolio/actions/runs/53164416611) — success.

These checks are limited to their configured assertions. No live penetration test, independent cryptographic review, hosting-header audit, or exhaustive manual accessibility review is claimed.

## Priority follow-up

1. Decide whether the site should remain on GitHub Pages or move behind a host/CDN that can set response security headers; no migration should occur without owner approval.
2. Confirm the WeChat QR image's source and publication rights. The current embedded PNG is a 480×480 data URI with alt text `WeChat QR code, ID Tarhadi97`; repository history and inventory do not establish who generated it or its license.
3. Keep the Rust legacy shared-buffer limitations visible; avoid describing the utility as encryption or secure storage.
4. Continue reviewing external URLs and visitor-facing data flows when frontend code changes.
5. Perform manual keyboard and screen-reader checks after significant interface changes.

## Conclusion

The repository has meaningful automated regression controls, including reproducible browser-test dependencies and multi-engine browser coverage. The current CSP materially restricts script execution, but inline styles remain allowed. The Rust/WASM utility is not cryptographic protection and is not currently integrated into the portfolio page. This review is a source-and-CI assessment only, not a security certification.


## Follow-up audit — PR #58 (2027-01-02)

The live HTTP check is a point-in-time, read-only observation. It does not attempt exploitation, test every URL, inspect every CDN edge, or establish a penetration-test result. The audit script's baseline CSP checks are limited to selected directives. The response-header gaps above are findings, not proof that the site is otherwise insecure.

The browser workflow log reported a successful axe-core scan in all three engines. The test fails on serious/critical WCAG 2.1 A/AA findings; lower-impact findings are logged as non-blocking. Therefore, a passing run must not be represented as a complete WCAG conformance assessment or a substitute for assistive-technology testing.
