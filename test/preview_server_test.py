import unittest
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

class TestPreviewServer(unittest.TestCase):
    def test_import_and_page_generation(self):
        import preview_server
        self.assertIsNotNone(preview_server.PAGE)
        self.assertGreater(len(preview_server.PAGE), 1000)
        self.assertTrue(b"<!doctype html>" in preview_server.PAGE.lower())

    def test_pwa_assets_extraction(self):
        import preview_server
        self.assertIsNotNone(preview_server.MANIFEST)
        self.assertIsNotNone(preview_server.SERVICE_WORKER)
        self.assertIsNotNone(preview_server.APP_ICON)
        self.assertTrue(b"SignSpeak AI" in preview_server.MANIFEST)

if __name__ == '__main__':
    unittest.main()
