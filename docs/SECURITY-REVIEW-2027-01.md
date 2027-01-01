# Portfolio Security Review

**Review date:** 2027-01-01  
**Reviewed baseline revision:** `2d267611b8ed55460a9ae890f4d2f7973baa2004fac32ab6e188a6964116def5`  
**Scope:** Static source review of `index.html`, `scripts/main.js`, and the current Content Security Policy (CSP). This is not a penetration test, a hosting-header audit, or a guarantee that the deployed site is vulnerability-free.

## Executive summary

The portfolio uses same-origin JavaScript and CSS files. The current CSP blocks inline executable scripts, while still allowing inline styles. That remaining style allowance is relevant because the interface updates CSS properties at runtime for dialogs, pointer effects, and motion. No claim of complete security is made by this source review.

## Findings

This review was refreshed against the baseline revision above after a repository-wide source and workflow inspection. The follow-up fixes are being proposed separately in branch `fix/portfolio-audit-2027-01`; this document describes the baseline and does not claim that those proposed changes have already passed CI or been deployed.

### 1. CSP blocks inline scripts; inline styles remain allowed

Current policy in `index.html`:

```text
default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; form-action 'none'; object-src 'none'
```

- `script-src 'self'` permits scripts loaded from the same origin and does not include `'unsafe-inline'`.
- `style-src 'self' 'unsafe-inline'` permits same-origin stylesheets and inline style attributes/blocks.
- `object-src 'none'` blocks plugin-based embedded content such as object and embed elements.
- The page loads its executable application code from `scripts/main.js`. Its JSON-LD metadata block is structured data, not executable application JavaScript.
- Runtime code writes style properties for modal scroll locking, temporary clipboard fallback positioning, and CSS custom properties used by visual effects. Removing `'unsafe-inline'` from `style-src` without redesigning those behaviors may break functionality.

The CSP is delivered through an HTML meta element. This review does not verify response headers or any additional policy configured by the hosting platform.

**Recommendation:** Keep the current policy documented accurately. If tightening `style-src` further, first replace runtime style writes with CSS classes or another compatible design, then test dialogs, clipboard fallback, responsive behavior, and motion in real browsers. Do not add nonces or hashes mechanically.

### 2. Same-origin frontend dependencies

The reviewed HTML loads the main stylesheet from `styles/main.css` and application code from `scripts/main.js`. No third-party JavaScript or stylesheet URL is declared in those references.

**Recommendation:** Preserve the small dependency surface. Pin and review any future third-party dependency before adding it.

### 3. New-tab links

The reviewed email-provider links that open a new tab use `rel="noopener"`.

**Recommendation:** Keep `noopener` on links using `target="_blank"`. Add `noreferrer` only when suppressing referrer information is also intended.

### 4. DOM construction and user-controlled content

The prior source review did not identify `innerHTML`, `eval()`, or `document.write()` usage. Continue preferring `textContent` and explicit DOM APIs when constructing interface content. This is a source observation, not proof that every data flow is safe.

**Recommendation:** Validate future externally supplied URLs and avoid inserting untrusted strings as HTML or SVG markup.

### 5. Public contact information

Contact details embedded in or decoded by frontend code are public to visitors. Encoding such as Base64 is reversible and is not encryption.

**Recommendation:** Never place credentials, API keys, access tokens, or private information in the static site.

### 6. Reveal animation regression in the baseline stylesheet

The baseline `styles/main.css` ends with a global `.reveal` rule that forces `opacity: 1`, `translate: none`, `scale: 1`, and `rotate: none` using `!important`. Those declarations override the reveal states defined earlier in the stylesheet, so the IntersectionObserver still adds `.in` but the intended scroll-entry animation is visually disabled. The accompanying horizontal-overflow clipping rule is independent and should remain in place.

**Recommendation:** Remove the global reveal override, preserve the horizontal overflow guard, and add a browser regression test that checks a reveal element transitions from its hidden state to its visible state when it enters the viewport.

### 7. CI dependency reproducibility

The browser workflow installs exact top-level versions of Playwright and axe-core, but the repository does not currently commit an npm manifest and lockfile for the browser-test toolchain. Exact direct versions reduce drift, but transitive npm dependency resolution is not fully locked across future runs.

**Recommendation:** Add a reviewed `package.json` and generated `package-lock.json`, then use `npm ci` in CI. Do not hand-author a lockfile; generate and validate it with npm so integrity hashes and the complete dependency graph are correct.

### 8. Automated checks have limits

Browser smoke tests and axe-core checks detect selected regressions. They do not establish complete keyboard, screen-reader, privacy, browser-compatibility, or security correctness.

**Recommendation:** Continue manual keyboard and assistive-technology checks after significant UI changes, and test clipboard and deep-link fallbacks on supported devices.

## Validation evidence and limitations

- The reviewed HTML references same-origin `styles/main.css` and `scripts/main.js`.
- The current CSP contains `script-src 'self'`, `style-src 'self' 'unsafe-inline'`, and `object-src 'none'`.
- The application code performs runtime style writes; therefore the remaining inline-style allowance is not described as unnecessary.
- Automated browser and accessibility checks are regression tests, not security certification.
- No live penetration test, hosting response-header audit, or exhaustive dependency audit was performed as part of this review.

## Priority plan

1. **High:** Preserve the restrictive script policy and prevent accidental reintroduction of `'unsafe-inline'` under `script-src`.
2. **Medium:** Consider replacing runtime style mutations with CSS state classes before attempting to remove `'unsafe-inline'` from `style-src`.
3. **Medium:** Keep automated CSP and external-link regression checks aligned with the actual policy.
4. **Ongoing:** Keep secrets out of public frontend code and review future external dependencies and URL handling.

## Conclusion

The current policy is materially stronger for scripts than the previous review described: inline executable scripts are not permitted by `script-src`, and embedded objects are explicitly disabled by `object-src 'none'`. Inline styles remain permitted for compatibility with runtime style updates. This review is limited to the inspected source and must not be interpreted as a security certification.


## Follow-up: JavaScript dangerous-sink regression guard

The portfolio application source currently builds contact-card elements with DOM APIs and assigns visitor-facing values through text nodes. A targeted static regression guard is added for the main application script.

The guard rejects:
- eval(...) and new Function(...)
- assignments to innerHTML or outerHTML
- insertAdjacentHTML(...)
- document.write(...) and document.writeln(...)

It blanks comments and single/double-quoted strings before matching to reduce false positives. It is intentionally a narrow pattern-based check, not a JavaScript parser or proof that all data flows are safe. Template literals, obfuscated syntax, and other APIs remain subject to ordinary code review.

The CI workflow runs the guard and its regression tests. Passing the check means only that these specific patterns were not found in the scanned file; it does not establish complete security or replace manual review, accessibility testing, hosting-header inspection, or penetration testing.
