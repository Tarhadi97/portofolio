"""Unit tests for portfolio HTML structure and CSP validation."""
import unittest

from scripts.validate_html import validate_csp, validate_html


SAFE_POLICY = (
    "default-src 'none'; script-src 'self'; "
    "style-src 'self'; img-src 'self' data:; "
    "base-uri 'none'; form-action 'none'; object-src 'none'"
)
VALID_HTML = """<!doctype html>
<html lang="id">
<head>
<title>Portfolio test</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="A test portfolio">
<meta http-equiv="Content-Security-Policy" content="%s">
</head><body><h1>Portfolio</h1><img src="photo.png" alt="Portrait"><a href="#about">About</a><section id="about"></section></body>
</html>""" % SAFE_POLICY


class ContentSecurityPolicyTests(unittest.TestCase):
    def test_accepts_current_documented_policy(self):
        self.assertEqual(validate_csp([SAFE_POLICY]), [])

    def test_rejects_inline_script_execution(self):
        policy = SAFE_POLICY.replace("script-src 'self'", "script-src 'self' 'unsafe-inline'")
        self.assertTrue(any("script-src" in problem for problem in validate_csp([policy])))

    def test_rejects_eval_in_script_policy(self):
        policy = SAFE_POLICY.replace("script-src 'self'", "script-src 'self' 'unsafe-eval'")
        self.assertTrue(any("script-src" in problem for problem in validate_csp([policy])))

    def test_rejects_wildcard_script_source(self):
        policy = SAFE_POLICY.replace("script-src 'self'", "script-src 'self' *")
        self.assertTrue(any("script-src" in problem for problem in validate_csp([policy])))

    def test_requires_exactly_one_policy(self):
        self.assertTrue(validate_csp([]))
        self.assertTrue(validate_csp([SAFE_POLICY, SAFE_POLICY]))

    def test_rejects_duplicate_directives(self):
        self.assertTrue(any("duplicate CSP directive" in problem for problem in validate_csp([SAFE_POLICY + "; script-src 'self'"])))

    def test_rejects_wildcard_style_source(self):
        policy = SAFE_POLICY.replace("style-src 'self'", "style-src 'self' *")
        self.assertTrue(any("style-src" in problem for problem in validate_csp([policy])))

    def test_rejects_inline_styles(self):
        policy = SAFE_POLICY.replace("style-src 'self'", "style-src 'self' 'unsafe-inline'")
        self.assertTrue(any("style-src" in problem for problem in validate_csp([policy])))

    def test_requires_restrictive_default_source(self):
        policy = SAFE_POLICY.replace("default-src 'none'", "default-src 'self'")
        self.assertTrue(any("default-src" in problem for problem in validate_csp([policy])))

    def test_rejects_broad_https_script_scheme(self):
        policy = SAFE_POLICY.replace("script-src 'self'", "script-src 'self' https:")
        self.assertTrue(any("script-src" in problem for problem in validate_csp([policy])))

    def test_requires_explicit_object_src_none(self):
        policy = SAFE_POLICY.replace("; base-uri", "; object-src 'self'; base-uri")
        self.assertTrue(any("object-src" in problem for problem in validate_csp([policy])))

    def test_rejects_additional_default_source(self):
        policy = SAFE_POLICY.replace("default-src 'none'", "default-src 'none' https:")
        self.assertTrue(any("default-src" in problem for problem in validate_csp([policy])))

    def test_rejects_unreviewed_connect_src_directive(self):
        self.assertTrue(any("unexpected CSP directive: connect-src" in problem for problem in validate_csp([SAFE_POLICY + "; connect-src https:"])))

    def test_rejects_unreviewed_report_uri_directive(self):
        self.assertTrue(any("unexpected CSP directive: report-uri" in problem for problem in validate_csp([SAFE_POLICY + "; report-uri https://example.invalid/csp"])))


class PortfolioHtmlTests(unittest.TestCase):
    def test_accepts_valid_minimal_document(self):
        self.assertTrue(all(not problems for problems in validate_html(VALID_HTML).values()))

    def test_rejects_missing_language(self):
        self.assertTrue(validate_html(VALID_HTML.replace('<html lang="id">', '<html>'))["HTML language attribute"])

    def test_rejects_empty_language(self):
        self.assertTrue(validate_html(VALID_HTML.replace('lang="id"', 'lang=""'))["HTML language attribute"])

    def test_rejects_missing_title(self):
        self.assertTrue(validate_html(VALID_HTML.replace("<title>Portfolio test</title>", ""))["document title"])

    def test_rejects_empty_title(self):
        self.assertTrue(validate_html(VALID_HTML.replace("Portfolio test", "   "))["document title"])

    def test_rejects_missing_viewport(self):
        self.assertTrue(validate_html(VALID_HTML.replace('<meta name="viewport" content="width=device-width, initial-scale=1">', ""))["viewport metadata"])

    def test_rejects_duplicate_viewport(self):
        duplicate = '<meta name="viewport" content="width=device-width">'
        html = VALID_HTML.replace("</head>", duplicate + "</head>")
        self.assertTrue(validate_html(html)["viewport metadata"])

    def test_rejects_missing_image_alt(self):
        html = VALID_HTML.replace(' alt="Portrait"', "")
        self.assertTrue(validate_html(html)["img elements missing alt attributes"])

    def test_rejects_new_tab_without_noopener(self):
        html = VALID_HTML.replace('href="#about"', 'href="https://example.com" target="_blank"')
        self.assertTrue(validate_html(html)["target=_blank links missing noopener"])

    def test_accepts_new_tab_with_noopener(self):
        html = VALID_HTML.replace('href="#about"', 'href="https://example.com" target="_blank" rel="noopener noreferrer"')
        self.assertFalse(validate_html(html)["target=_blank links missing noopener"])

    def test_rejects_duplicate_ids(self):
        html = VALID_HTML.replace('<section id="about">', '<section id="about"><div id="about">')
        self.assertTrue(validate_html(html)["duplicate HTML id attributes"])

    def test_rejects_broken_fragment(self):
        html = VALID_HTML.replace('href="#about"', 'href="#missing"')
        self.assertTrue(validate_html(html)["fragment links without matching id"])

    def test_rejects_duplicate_attributes(self):
        html = VALID_HTML.replace('<img src="photo.png"', '<img src="photo.png" src="other.png"')
        self.assertTrue(validate_html(html)["duplicate attributes"])

    def test_rejects_missing_doctype(self):
        self.assertTrue(validate_html(VALID_HTML.replace("<!doctype html>", ""))["HTML5 doctype"])

    def test_rejects_missing_meta_description(self):
        html = VALID_HTML.replace('<meta name="description" content="A test portfolio">', "")
        self.assertTrue(validate_html(html)["meta description"])

    def test_rejects_empty_meta_description(self):
        html = VALID_HTML.replace('content="A test portfolio"', 'content=" "')
        self.assertTrue(validate_html(html)["meta description"])

    def test_rejects_missing_primary_heading(self):
        html = VALID_HTML.replace("<h1>Portfolio</h1>", "")
        self.assertTrue(validate_html(html)["primary heading"])

    def test_rejects_empty_primary_heading(self):
        html = VALID_HTML.replace("<h1>Portfolio</h1>", "<h1> </h1>")
        self.assertTrue(validate_html(html)["primary heading"])

    def test_accepts_multiple_primary_headings(self):
        html = VALID_HTML.replace("</h1>", "</h1><h1>Second heading</h1>")
        self.assertFalse(validate_html(html).get("primary heading", []))


if __name__ == "__main__":
    unittest.main()
