"""Unit tests for the portfolio CSP policy validator."""
import unittest

from scripts.validate_html import validate_csp


SAFE_POLICY = (
    "default-src 'none'; script-src 'self'; "
    "style-src 'self' 'unsafe-inline'; img-src 'self' data:; "
    "base-uri 'none'; form-action 'none'; object-src 'none'"
)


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
        policy = SAFE_POLICY + "; script-src 'self'"
        self.assertTrue(any("duplicate CSP directive" in problem for problem in validate_csp([policy])))

    def test_rejects_wildcard_style_source(self):
        policy = SAFE_POLICY.replace("style-src 'self' 'unsafe-inline'", "style-src 'self' 'unsafe-inline' *")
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
        policy = SAFE_POLICY + "; connect-src https:"
        self.assertTrue(any("unexpected CSP directive: connect-src" in problem
                            for problem in validate_csp([policy])))

    def test_rejects_unreviewed_report_uri_directive(self):
        policy = SAFE_POLICY + "; report-uri https://example.invalid/csp"
        self.assertTrue(any("unexpected CSP directive: report-uri" in problem
                            for problem in validate_csp([policy])))


if __name__ == "__main__":
    unittest.main()
