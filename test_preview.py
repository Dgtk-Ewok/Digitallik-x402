"""Local-only checks for the Python quote client."""
import unittest
from unittest.mock import patch
from urllib.error import HTTPError
from preview import inspect_tool

class PreviewTest(unittest.TestCase):
    @patch("urllib.request.build_opener")
    def test_identified_unsigned_quote(self, build):
        call = build.return_value.open
        call.side_effect = HTTPError("https://example.invalid", 402, "quote",
                                     {"Payment-Required": "fixture"}, None)
        self.assertEqual(inspect_tool("calculate_ltv", {})["paid"], False)
        request = call.call_args.args[0]
        self.assertTrue(request.get_header("User-agent").startswith("Digitallik-x402-preview/"))
        self.assertEqual(set(dict(request.header_items())), {"User-agent", "Content-type"})

    @patch("urllib.request.build_opener")
    def test_reject_unexpected_responses(self, build):
        for code in [302, 402, 403, 503]:
            build.return_value.open.side_effect = HTTPError("https://example.invalid", code, "error", {}, None)
            with self.assertRaises(HTTPError):
                inspect_tool("calculate_ltv", {})

if __name__ == "__main__":
    unittest.main()
