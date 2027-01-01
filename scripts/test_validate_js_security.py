import unittest

from scripts.validate_js_security import validate_source


class JavaScriptSecurityGuardTests(unittest.TestCase):
    def test_allows_safe_dom_construction(self):
        source = """
        const node = document.createElement('p');
        node.textContent = userInput;
        parent.appendChild(node);
        """
        self.assertEqual(validate_source(source), [])

    def test_rejects_dynamic_code_execution(self):
        source = "eval(payload);\nconst fn = new Function('return 1');"
        findings = validate_source(source)
        self.assertEqual(len(findings), 2)
        self.assertIn("1: dynamic code execution (eval)", findings)
        self.assertIn("2: dynamic function construction", findings)

    def test_rejects_html_string_sinks(self):
        source = """
        target.innerHTML = untrusted;
        target.outerHTML = markup;
        target.insertAdjacentHTML('beforeend', markup);
        document.write(markup);
        document.writeln(markup);
        """
        findings = validate_source(source)
        self.assertEqual(len(findings), 5)

    def test_ignores_comments_and_string_literals(self):
        source = '''
        // eval(payload); target.innerHTML = value;
        /* document.write(value); new Function("x"); */
        const note = "target.innerHTML = harmless text";
        const template = `eval(not_code)`;
        '''
        self.assertEqual(validate_source(source), [])

    def test_reports_original_line_number(self):
        source = "\n\nnode.innerHTML = value;"
        self.assertEqual(validate_source(source), ["3: HTML string assignment"])


if __name__ == "__main__":
    unittest.main()
