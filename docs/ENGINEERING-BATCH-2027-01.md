# Engineering Batch — January 2027

**Repository:** `Tarhadi97/portofolio`  
**Current main revision reviewed:** `8b1f32f3b718dffde571d72ce0d519a9a7568bb6ad59b3c2089782f3157fd07b`  
**Scope:** portfolio repository only. No changes are proposed to other repositories.

## Merged engineering batches

### PR #53 — portfolio hardening and regression coverage

The batch expanded quality gates across HTML/CSP, JavaScript, Rust, and WebAssembly. It also added workflow timeouts/concurrency controls, stricter deployment artifact checks, and documentation.

### PR #54 — asset integrity and no-JavaScript fallback

- Added `scripts/validate_assets.py` to resolve local HTML references and CSS `url(...)` references against the repository root.
- Added regression tests for valid/missing assets, path traversal, and ignored external/data destinations.
- Required one non-empty primary `h1` and exactly one non-empty meta description.
- Added a browser test with JavaScript disabled to verify that the professional summary remains available.
- Quality workflow runs the asset validator.

### PR #55 — JavaScript dangerous-sink regression guard

- Added `scripts/validate_js_security.py` and regression tests.
- The guard rejects selected dangerous patterns: `eval(...)`, `new Function(...)`, assignments to `innerHTML`/`outerHTML`, `insertAdjacentHTML(...)`, and `document.write(...)`/`document.writeln(...)`.
- It blanks comments and single/double-quoted strings before matching while preserving line numbers.
- It is a narrow pattern-based guard, not a JavaScript parser. Template literals, obfuscated syntax, alternate sinks, and unsafe data flows still require review.

### PR #56 — reproducible browser-test dependencies

- Added `package.json` and a genuine npm-generated `package-lock.json`.
- Pinned `playwright` 1.66.1 and `axe-core` 4.14.1, with the transitive Playwright Core version locked.
- Browser CI now uses `npm ci --ignore-scripts --no-audit --no-fund` instead of resolving dependencies during each run.
- The temporary lockfile-generation workflow was removed after the generated lockfile was retrieved and validated.

## Post-merge validation on main

The merge commit is `8b1f32f3b718dffde571d72ce0d519a9a7568bb6ad59b3c2089782f3157fd07b`.

| Workflow | Run | Result |
|---|---:|---|
| Portfolio Quality Checks | [53160507504](https://github.com/Tarhadi97/portofolio/actions/runs/53160507504) | Success |
| Browser smoke tests | [53160507532](https://github.com/Tarhadi97/portofolio/actions/runs/53160507532) | Success |
| Deploy Rust Wasm | [53160507488](https://github.com/Tarhadi97/portofolio/actions/runs/53160507488) | Success |

The PR #56 browser run also completed successfully on Chromium, Firefox, and WebKit, including locked dependency installation.

## Current validation coverage

- HTML structure, metadata, CSP baseline, duplicate attributes/IDs, fragment links, and image alternative text.
- Local asset integrity for HTML and CSS references.
- JavaScript syntax and selected dangerous-sink patterns.
- Python validator compilation and regression tests.
- Rust formatting, dependency metadata, host tests/Clippy, WASM Clippy, and release WASM build.
- Browser smoke tests on Chromium, Firefox, and WebKit, including project-subpath asset loading, reveal transitions, language persistence, reduced-motion behavior, navigation, dialogs, clipboard fallbacks, keyboard focus handling, and automated accessibility checks.
- Deployment packaging and published-site checks for required assets and WASM output.

These are regression gates for the behaviors explicitly tested. A green workflow does not prove the absence of all defects or vulnerabilities.

## Open limitations and follow-up work

1. **No independent penetration test:** no formal penetration test or security certification has been performed.
2. **Hosting response headers:** source-level CSP is documented, but live response headers and hosting configuration still need a separate inspection.
3. **Inline styles:** CSP currently allows `'unsafe-inline'` in `style-src` because the application uses runtime style changes. Do not remove it without refactoring and browser regression tests.
4. **QR asset provenance:** the source and license provenance of the embedded WeChat QR asset still require owner confirmation. No origin or license is inferred.
5. **Rust legacy API:** the legacy global buffer is shared and non-reentrant. Callers must serialize access. The v2 API uses caller-owned memory but remains an unsafe FFI boundary.
6. **WASM integration:** the module is built and deployed, but the portfolio page does not currently call it. Build success is not evidence of application integration.
7. **Memory erasure:** the legacy volatile overwrite is best-effort and does not prove every copy of data is erased.
8. **Manual accessibility review:** automated checks do not replace keyboard-only testing with real devices, screen-reader testing, or user testing.

## Review and merge policy

Changes are developed on branches and submitted through pull requests. The repository owner controls all merges. No workflow or assistant action should merge a PR without explicit owner approval.
