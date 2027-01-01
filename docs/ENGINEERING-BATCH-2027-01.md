# Engineering Batch — January 2027

**Repository:** `Tarhadi97/portofolio`  
**Branch:** `improve/portfolio-hardening-batch-2027-01`  
**Scope:** portfolio repository only. No changes are proposed to other repositories.

## Change set

This batch groups related maintenance and regression-prevention work into one reviewable pull request.

1. Expanded HTML parsing to detect repeated attributes.
2. Added a required non-empty document language check.
3. Added a required non-empty document title check.
4. Added a single viewport metadata requirement.
5. Tightened `target="_blank"` validation to require `noopener`.
6. Retained duplicate-ID detection.
7. Retained broken fragment-link detection.
8. Retained missing image-alt detection.
9. Retained the exact documented CSP baseline and rejection of unreviewed directives.
10. Added regression tests for missing/empty language and title metadata.
11. Added regression tests for missing and duplicated viewport metadata.
12. Added regression tests for duplicate attributes and duplicate IDs.
13. Added regression tests for broken fragment links and missing image alternatives.
14. Added regression tests for safe and unsafe new-tab links.
15. Expanded Rust CI to run all host targets and host Clippy.
16. Added locked Cargo metadata validation.
17. Added Python validation-script compilation checks.
18. Added job timeouts and concurrency cancellation to quality/browser workflows.
19. Hardened browser workflow source download with strict shell failure handling and disabled npm lifecycle scripts for the pinned test-tool installation.
20. Hardened Pages packaging to require exactly one WASM output and verify the WebAssembly magic header.
21. Expanded post-deployment checks to validate the live HTML language, required assets, reveal stylesheet marker, JavaScript observer marker, and WASM signature.
22. Updated README workflow and repository structure documentation.

## Validation gates

The pull request must pass:
- HTML/CSP structural validator and Python regression tests.
- Inline JavaScript syntax check.
- Python compile check.
- Rust formatting, all-target host tests, host Clippy, WASM Clippy, and release WASM build.
- Browser smoke suite on Chromium, Firefox, and WebKit.
- The deployment workflow will run only after a change reaches `main`; its live-site checks are not evidence until an authorized merge and deployment actually occur.

## Known limitations — not silently waived

- The browser test toolchain still has pinned direct npm versions but no committed `package.json` / `package-lock.json`. A lockfile must be generated and verified with npm, not hand-authored. This remains a reproducibility improvement for a later dedicated change.
- The WeChat QR asset's original source and license provenance still require owner confirmation. No source or license is invented here.
- The Rust legacy API still exposes a shared mutable global buffer. It is retained for ABI compatibility and must be serialized by callers.
- The Rust/WASM module is built and published but is not currently called by the portfolio page.
- Automated checks do not replace manual assistive-technology testing, a hosting-header review, or a penetration test.

## Review policy

This batch is submitted as a pull request. It must not be merged automatically. Merge authorization remains with the repository owner.


## Reliability batch — January 2027 (follow-up)

This follow-up batch adds independent checks for local asset integrity and a no-JavaScript fallback.

- `scripts/validate_assets.py` resolves local HTML references and local CSS `url(...)` references against the repository root.
- External URLs, data URLs, and fragment-only links are intentionally excluded.
- URL decoding and resolved-path containment checks prevent encoded or relative path traversal from being treated as valid repository assets.
- `scripts/test_validate_assets.py` covers valid assets, missing HTML assets, missing CSS assets, path traversal, and ignored external/inline destinations.
- The quality workflow runs the asset validator as a required static gate.
- The browser smoke suite opens a separate JavaScript-disabled context and checks that the no-script professional summary remains visible.

The browser workflow still installs exact pinned Playwright and axe-core versions directly because a generated npm lockfile could not be reliably produced in this environment. No hand-written lockfile is introduced; deterministic npm lockfile adoption remains open.
