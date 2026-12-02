import importlib.util
import json
from pathlib import Path
import tempfile
import unittest
from urllib.request import Request

script = Path(__file__).resolve().parents[1] / "scripts" / "sync-publications.py"
spec = importlib.util.spec_from_file_location("sync_publications", script)
sync = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sync)

NOTE = "https://note.com/atoposdb/rss"
MEDIUM = "https://medium.com/feed/atoposdb"
AUTHOR = "https://lateralthinkingmachines.medium.com/feed"
STORY = "https://medium.com/atoposdb/sample-123456789abc"
ALIAS = "https://lateralthinkingmachines.medium.com/earlier-title-123456789abc"


def record(platform="note", url="https://note.com/atoposdb/n/n123", **fields):
    return {"platform": platform, "title": "Example", "description": "Plain description.", "url": url,
            "publishedAt": "2026-12-01T12:00:00Z", "lang": "und", "type": "Essay", "topics": [],
            "source": "rss", **fields}


class SyncTests(unittest.TestCase):
    def test_scoped_addresses_and_aliases(self):
        self.assertEqual(sync.canonical("note", "https://note.com/atoposdb/n/n123?from=feed#content"),
                         "https://note.com/atoposdb/n/n123")
        for address in ("https://note.com/other/n/n123", "https://note.com.evil.test/atoposdb/n/n123",
                        "https://user@note.com/atoposdb/n/n123", "https://note.com:443/atoposdb/n/n123",
                        "http://note.com/atoposdb/n/n123", "https://note.com/atoposdb/n/%2Fother"):
            self.assertIsNone(sync.canonical("note", address))
        self.assertEqual(sync.key("medium", STORY), sync.key("medium", ALIAS))
        self.assertIsNone(sync.canonical("medium", "https://medium.com/other/story-123456789abc"))
        with self.assertRaises(ValueError):
            sync.key("medium", "https://medium.com/atoposdb/about")

    def test_feed_scope_and_plain_text(self):
        raw = b"""<rss version="2.0"><channel><link>https://note.com/atoposdb</link><language>ja</language>
          <item><title>Example</title><link>https://note.com/atoposdb/n/n123</link>
          <pubDate>Tue, 01 Dec 2026 21:00:00 +0900</pubDate>
          <description>&lt;script&gt;bad()&lt;/script&gt;&lt;p&gt;Safe &amp;amp; sound&lt;/p&gt;</description></item>
          <item><title>Other</title><link>https://note.com/other/n/n999</link></item></channel></rss>"""
        self.assertEqual(sync.parse_feed(NOTE, raw), [record(description="Safe & sound")])
        with self.assertRaises(ValueError):
            sync.parse_feed(MEDIUM, raw)
        with self.assertRaises(ValueError):
            sync.parse_feed(NOTE, raw.replace(b"21:00:00", b"25:99:00"))

    def test_xml_limits_and_redirect_scope(self):
        xml = '<!DOCTYPE rss [<!ENTITY example "bad">]><rss/>'
        for payload in (xml.encode(), xml.encode("utf-16"), b"a" * (sync.MAX_BYTES + 1)):
            with self.assertRaises(ValueError):
                sync.parse_feed(NOTE, payload)
        with self.assertRaises(ValueError):
            sync.FeedRedirects().redirect_request(Request(NOTE), None, 302, "", {}, "https://example.com/rss")

    def test_date_and_language_need_explicit_evidence(self):
        for value in ("not a date", "2026-12-01", None):
            self.assertIsNone(sync.date_value(value))
        self.assertEqual(sync.language(None), "und")
        self.assertEqual(sync.language("en<script>"), "und")
        self.assertEqual(sync.language("pt-BR"), "pt-br")

    def test_refresh_preserves_archive_editorial_fields_and_is_idempotent(self):
        original = record(source="editorial", title="Editorial title", lang="ja", publishedAt="2026-12-01",
                          topics=["Philosophy"], collection="lateral-thinking")
        archive = record(url="https://note.com/atoposdb/n/n456", title="Archived story")
        authored = record("medium", ALIAS, publishedAt="2026-11-30T00:00:00Z")
        in_publication = record("medium", STORY)
        feeds = {AUTHOR: [authored], MEDIUM: [in_publication], NOTE: [record()]}
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "publications.json"
            withdrawals = Path(directory) / "withdrawals.json"
            path.write_text(json.dumps([original, archive]), encoding="utf-8")
            sync.refresh(path, withdrawals, lambda feed: feeds.get(feed, []))
            self.assertEqual(json.loads(path.read_text()), [
                {**original, "publishedAt": "2026-12-01T12:00:00Z"}, archive, authored])
            before, stat = path.read_bytes(), path.stat()
            sync.refresh(path, withdrawals, lambda feed: feeds.get(feed, []))
            self.assertEqual(path.read_bytes(), before)
            self.assertEqual(path.stat().st_ino, stat.st_ino)

    def test_partial_or_total_failure_leaves_exact_original(self):
        for all_fail in (False, True):
            with self.subTest(all_fail=all_fail), tempfile.TemporaryDirectory() as directory:
                path = Path(directory) / "publications.json"
                path.write_bytes(b" [] \n")
                def failed(feed):
                    if feed == AUTHOR or all_fail:
                        raise OSError("fixture unavailable")
                    return [record()] if feed == NOTE else []
                with self.assertRaisesRegex(RuntimeError, "retained the previous registry"):
                    sync.refresh(path, Path(directory) / "withdrawals.json", failed)
                self.assertEqual(path.read_bytes(), b" [] \n")

    def test_source_corrections_and_confirmed_withdrawals(self):
        original = record(topics=["Engineering"], work="same-work", collection="ai-memory", lang="ja",
                          type="Tutorial", publishedAt="2026-11-30T00:00:00Z")
        corrected = record(title="Corrected title", description="Corrected summary", lang="und")
        incoming = {sync.key("note", original["url"]): corrected}
        self.assertEqual(sync.reconcile([original], incoming, set()),
                         [{**original, "title": corrected["title"], "description": corrected["description"]}])
        medium = record("medium", STORY)
        medium_key = sync.key("medium", ALIAS)
        self.assertEqual(sync.reconcile([medium], {medium_key: medium}, {medium_key}), [])
        self.assertEqual(sync.reconcile([], {medium_key: medium}, {medium_key}), [])
        with self.assertRaisesRegex(ValueError, "Duplicate registry edition"):
            sync.reconcile([medium, {**medium, "url": ALIAS}], {}, set())


if __name__ == "__main__":
    unittest.main()
