import importlib.util
import pathlib
import unittest

script = pathlib.Path(__file__).resolve().parents[1] / "scripts" / "sync-publications.py"
spec = importlib.util.spec_from_file_location("sync_publications", script)
sync = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sync)

class SyncTests(unittest.TestCase):
    def test_allowlist_and_medium_dedup(self):
        self.assertEqual(sync.canonical("note", "https://note.com/atoposdb/n/n123?from=feed"), "https://note.com/atoposdb/n/n123")
        self.assertIsNone(sync.canonical("note", "https://note.com/other/n/n123"))
        self.assertIsNone(sync.canonical("note", "https://note.com.evil.test/atoposdb/n/n123"))
        self.assertEqual(sync.key("medium","https://medium.com/atoposdb/story-abcd1234"), sync.key("medium","https://lateralthinkingmachines.medium.com/story-abcd1234"))
    def test_feed_parse_and_escape(self):
        raw = b'<rss version="2.0"><channel><language>en</language><item><title>Example</title><link>https://note.com/atoposdb/n/n123</link><pubDate>Tue, 01 Dec 2026 12:00:00 +0000</pubDate><description>&lt;script&gt;bad()&lt;/script&gt;&lt;p&gt;Safe&lt;/p&gt;</description></item><item><title>Other</title><link>https://note.com/other/n/n999</link></item></channel></rss>'
        items = sync.parse_feed("note", "Essay", raw)
        self.assertEqual(len(items), 1)
        self.assertEqual(items[0]["description"], "Safe")
        self.assertEqual(items[0]["publishedAt"], "2026-12-01T12:00:00Z")
        self.assertEqual(items[0]["lang"], "en")
        with self.assertRaises(ValueError):
            sync.parse_feed("note","Essay",b'<!DOCTYPE rss><rss/>')
    def test_date_and_language(self):
        self.assertIsNone(sync.date_value("not a date"))
        self.assertEqual(sync.language("記憶について", "", ""), "ja")
        self.assertEqual(sync.language("Example", "", ""), "und")

if __name__ == "__main__":
    unittest.main()
