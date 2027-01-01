"""Regression tests for local portfolio asset validation."""
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

from scripts.validate_assets import validate_assets


class LocalAssetValidationTests(unittest.TestCase):
    def test_accepts_existing_local_assets_and_external_urls(self):
        with TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "styles").mkdir()
            (root / "scripts").mkdir()
            (root / "styles" / "main.css").write_text(".hero{background:url(../images/hero.svg)}", encoding="utf-8")
            (root / "scripts" / "main.js").write_text("void 0;", encoding="utf-8")
            (root / "images").mkdir()
            (root / "images" / "hero.svg").write_text("<svg/>", encoding="utf-8")
            html = root / "index.html"
            html.write_text(
                '<link rel="stylesheet" href="styles/main.css">'
                '<script src="scripts/main.js"></script>'
                '<a href="https://example.com">External</a>'
                '<img src="data:image/png;base64,AA==" alt="inline">',
                encoding="utf-8",
            )
            self.assertEqual(validate_assets(html, root), [])

    def test_reports_missing_local_html_asset(self):
        with TemporaryDirectory() as directory:
            root = Path(directory)
            html = root / "index.html"
            html.write_text('<script src="scripts/missing.js"></script>', encoding="utf-8")
            problems = validate_assets(html, root)
            self.assertEqual(len(problems), 1)
            self.assertIn("missing file", problems[0])

    def test_reports_missing_css_url_asset(self):
        with TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "styles").mkdir()
            css = root / "styles" / "main.css"
            css.write_text(".hero{background:url(../images/missing.svg)}", encoding="utf-8")
            html = root / "index.html"
            html.write_text('<link rel="stylesheet" href="styles/main.css">', encoding="utf-8")
            problems = validate_assets(html, root)
            self.assertEqual(len(problems), 1)
            self.assertIn("missing file", problems[0])

    def test_rejects_path_traversal(self):
        with TemporaryDirectory() as directory:
            root = Path(directory)
            html = root / "index.html"
            html.write_text('<script src="../outside.js"></script>', encoding="utf-8")
            problems = validate_assets(html, root)
            self.assertEqual(len(problems), 1)
            self.assertIn("escapes repository root", problems[0])

    def test_ignores_fragment_and_inline_data_urls(self):
        with TemporaryDirectory() as directory:
            root = Path(directory)
            html = root / "index.html"
            html.write_text(
                '<a href="#section">Section</a><img src="data:image/svg+xml,%3Csvg/%3E" alt="icon">',
                encoding="utf-8",
            )
            self.assertEqual(validate_assets(html, root), [])


if __name__ == "__main__":
    unittest.main()
