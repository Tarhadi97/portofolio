# Asset and Third-Party License Inventory

Audit scope: repository files on branch `docs/copyright-all-rights-reserved`, reviewed on 1 January 2027. This is a repository-level inventory, not a legal determination of ownership.

## Findings

| Item | Location | Observed source/type | License or ownership status | Action |
|---|---|---|---|---|
| Portfolio layout, CSS, JavaScript, and written content | `index.html` | Inline implementation; no external stylesheet or script URL was found in the inspected file | Ownership is not independently verified by this audit | Confirm that the original implementation and any incorporated snippets are yours or appropriately permitted |
| Favicon | `index.html`, line 19 | Inline SVG data URI | No separate license notice found; authorship not independently verified | Confirm it was created for this portfolio or document its source |
| WeChat QR image | `index.html`, line 703 | Embedded PNG data URI; alt text identifies it as a WeChat QR code for Tarhadi97 | Source and permission are not documented in the repository | Confirm that you created/own the QR image or have permission to publish it |
| Brand/social icons | `index.html`, around lines 1054–1080 | Text glyphs and SVG path placeholders; the inspected `ICON_PATHS` values are empty | No external icon package or copied brand SVG path was identified in this section | If official brand artwork is added later, record the exact source and license/brand-use terms here |
| Rust dependencies | `Cargo.toml` | Dependency declarations, if any, are listed in the manifest | Must be checked against each dependency's own license | Keep dependency notices and comply with each crate's license |
| External destinations | `index.html` | Links are generated to GitHub, LinkedIn, WhatsApp, Instagram, OpenSea, Facebook, TikTok, YouTube, and email providers | These are outbound service links, not evidence that their logos or content are embedded | Follow each service's terms and brand guidelines when displaying its marks |

## External asset loading

The inspected `index.html` contains no external `<script src>`, stylesheet `<link>`, CSS `@import`, or CSS `url(...)` asset reference. The canonical URL and social metadata URLs are page metadata, not loaded assets. The inline favicon and embedded QR PNG are local data URIs.

## Maintenance rules

1. Before adding a font, icon, image, library, script, or copied code snippet, record its name, source URL, version (if applicable), license, and required attribution.
2. Do not apply this repository's All Rights Reserved notice to third-party material that is governed by its own license or terms.
3. Keep required copyright and license notices when redistributing third-party components.
4. Re-run this inventory whenever assets or dependencies change.

## Open verification items

- Confirm provenance and publication rights for the embedded WeChat QR PNG.
- Confirm authorship or permission for the inline SVG favicon.
- Review every declared Rust dependency and its license before treating the dependency inventory as complete.
- Confirm that all original code, copy, and design elements were created by the rights holder or are used with permission.

This inventory records what was observable in the repository at the time of review. It does not replace legal advice or establish ownership by itself.
