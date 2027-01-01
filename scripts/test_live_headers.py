import unittest

from scripts.check_live_headers import audit_response


BASE_CSP = "default-src 'none'; script-src 'self'; object-src 'none'"


class LiveHeaderAuditTests(unittest.TestCase):
    def test_accepts_https_html_with_meta_csp_and_referrer_policy(self):
        errors, warnings = audit_response(
            "https://example.test/",
            200,
            {"Content-Type": "text/html; charset=utf-8"},
            '<meta http-equiv="Content-Security-Policy" content="'
            + BASE_CSP
            + '"><meta name="referrer" content="strict-origin-when-cross-origin">',
        )
        self.assertEqual(errors, [])
        self.assertTrue(any("meta" in warning.lower() for warning in warnings))

    def test_rejects_http_and_non_html(self):
        errors, _ = audit_response(
            "http://example.test/",
            200,
            {"Content-Type": "application/json"},
            '<meta http-equiv="Content-Security-Policy" content="' + BASE_CSP + '">',
        )
        self.assertTrue(any("not HTTPS" in error for error in errors))
        self.assertTrue(any("text/html" in error for error in errors))

    def test_rejects_missing_or_weak_csp(self):
        errors, _ = audit_response(
            "https://example.test/",
            200,
            {"Content-Type": "text/html"},
            "<html><head></head></html>",
        )
        self.assertTrue(any("CSP" in error for error in errors))

    def test_response_csp_header_is_preferred(self):
        errors, warnings = audit_response(
            "https://example.test/",
            200,
            {
                "Content-Type": "text/html",
                "Content-Security-Policy": BASE_CSP,
                "Strict-Transport-Security": "max-age=31536000",
                "X-Content-Type-Options": "nosniff",
                "X-Frame-Options": "DENY",
                "Referrer-Policy": "strict-origin-when-cross-origin",
                "Permissions-Policy": "camera=(), microphone=()",
            },
            "<html></html>",
        )
        self.assertEqual(errors, [])
        self.assertEqual(warnings, [])


if __name__ == "__main__":
    unittest.main()
