# Portfolio Security Review

**Review date:** 2027-01-01  
**Reviewed revision:** `22e003ffe545ba69c7d668e07c8be9da10c3c18d83ddd506d37a3a3c38e9c0e4`  
**Scope:** Static source review of `index.html` and inline browser code. This is not a penetration test or a server-configuration audit.

## Executive summary

The reviewed source has a relatively small client-side attack surface. No external JavaScript or CSS dependencies were found. The scan found no `innerHTML`, `eval()`, or `document.write()` calls. Three `target="_blank"` anchors were found and all use `rel="noopener"`.

The main hardening opportunity is the current Content Security Policy (CSP), which permits inline scripts and styles. This review does not establish that the deployed site is vulnerability-free.

## Findings

### 1. CSP permits inline scripts and styles — hardening opportunity

Current policy:

```text
default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; form-action 'none'
```

`default-src 'none'` is a restrictive baseline. However, `script-src 'unsafe-inline'` weakens protection against script injection, and `style-src 'unsafe-inline'` permits inline styling. The image policy allows same-origin and data-URL images, currently used by embedded imagery and the favicon.

**Recommendation:** Move inline JavaScript and CSS into same-origin files in a separate, tested change. Then remove `unsafe-inline` from the applicable directives. Do not add a nonce or hash mechanically; account for static GitHub Pages delivery and runtime-generated styles. Validate all paths and browser behavior before deployment.

### 2. No external script or stylesheet dependencies found

No external `script src` or external CSS link was found in the reviewed HTML. This reduces third-party script supply-chain exposure.

**Recommendation:** Preserve this property unless a dependency is justified, pinned, and reviewed.

### 3. New-tab links checked

Three `target="_blank"` anchors were found; all include `rel="noopener"`.

**Recommendation:** Keep this protection on future links opening a new browsing context. Add `noreferrer` only if suppressing referrer information is also desired.

### 4. DOM construction patterns

No `innerHTML`, `eval()`, or `document.write()` calls were found. Contact cards are assembled with DOM methods and text content. Static SVG icon strings are parsed as SVG XML before insertion.

**Recommendation:** Continue using `textContent` and safe DOM APIs. Validate future user-controlled URLs and never pass untrusted content into HTML or SVG parsing.

### 5. Contact obfuscation is not encryption

Email and WhatsApp values are decoded with `atob()`. Base64 is reversible and only mildly obstructs automated harvesting; it does not protect secrets.

**Recommendation:** Treat these values as public contact information. Never put credentials, API keys, tokens, or private data in the page source.

### 6. Automated checks have limits

Browser smoke tests and axe-core checks cover important regressions, but cannot establish complete keyboard, screen-reader, privacy, or mobile-browser correctness.

**Recommendation:** Perform manual keyboard and screen-reader checks after significant UI changes. Test clipboard and deep-link fallbacks on actual supported devices.

## Validation evidence

- No external JavaScript or CSS URLs found in the reviewed HTML.
- No `innerHTML`, `eval()`, or `document.write()` calls found.
- Three new-tab anchors found; all include `rel="noopener"`.
- Two inline script blocks found, consistent with the current CSP allowance.
- Existing CI includes browser smoke tests and axe-core WCAG checks. These are regression checks, not security certification.

## Priority plan

1. **High:** Refactor inline JavaScript and CSS into same-origin files, then tighten CSP without `unsafe-inline`.
2. **Medium:** Add automated regression checks for CSP directives and external-link `rel` attributes.
3. **Medium:** Add manual screen-reader and device-level verification to release review.
4. **Ongoing:** Keep public contact details free of secrets and validate future externally supplied URLs.

## Conclusion

No obvious dangerous DOM sinks or third-party script dependencies were identified in this source review. The principal hardening opportunity is the current CSP allowance for inline JavaScript and CSS. The site should not be described as fully secure on the basis of this review alone.
