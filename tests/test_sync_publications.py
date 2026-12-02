import importlib.util
import json
from io import BytesIO
from email.message import Message
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch
from urllib.error import HTTPError
from urllib.request import Request

script = Path(__file__).resolve().parents[1] / "scripts" / "sync-publications.py"
sys.path.insert(0, str(script.parent))
spec = importlib.util.spec_from_file_location("sync_publications", script)
sync = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sync)

ZENN = "https://zenn.dev/atopos/feed"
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

    def test_scheduled_import_reports_public_cards_and_survives_source_failure(self):
        zenn = [record("zenn", f"https://zenn.dev/atopos/articles/{slug}", type="Engineering")
                for slug in ("ai-memory-revocation-derived-data", "ai-memory-history-evaluation")]
        curated = record("medium", STORY, source="editorial", title="Curated")
        x_post = record("x", "https://x.com/atoposdb/status/123", source="x-api", type="Short post")
        def fetch(feed):
            if feed == NOTE:
                raise OSError("fixture unavailable")
            return {ZENN: zenn, AUTHOR: [record("medium", ALIAS)]}.get(feed, [])
        with tempfile.TemporaryDirectory() as directory:
            base = Path(directory)
            path, report = base / "registry.json", base / "report.json"
            path.write_text(json.dumps([curated, record()]), encoding="utf-8")
            def run():
                return sync.refresh(path, base / "withdrawals.json", fetch, scheduled=True,
                                    fetch_x=lambda original: [x_post], report=report, verify_zenn=lambda url: None)
            result = run()
            self.assertEqual(result, json.loads(report.read_text()))
            self.assertEqual(result["sources"]["zenn"],
                             {"status": "ok", "discovered": 2, "added": 2, "updated": 0})
            self.assertEqual(result["sources"]["note"]["status"], "failed")
            self.assertEqual(result["sources"]["x"]["added"], 1)
            self.assertIn({"platform": "medium", "url": STORY}, result["expected"])
            self.assertNotIn({"platform": "medium", "url": ALIAS}, result["expected"])
            self.assertEqual(json.loads(path.read_text()), [curated, record(), *zenn, x_post])
            before = path.stat()
            repeat = run()
            self.assertTrue(all(source["added"] == source["updated"] == 0 for source in repeat["sources"].values()))
            self.assertEqual(path.stat().st_ino, before.st_ino)

    def test_new_zenn_slug_is_retried_independently_and_existing_cards_are_retained(self):
        published, pending = [record("zenn", "https://zenn.dev/atopos/articles/" + name)
                              for name in ("published", "pending")]
        items = [published, pending]
        def fetch(feed):
            return items if feed == ZENN else []
        with tempfile.TemporaryDirectory() as directory:
            base = Path(directory)
            path = base / "registry.json"
            path.write_text("[]", encoding="utf-8")
            def run(verify):
                return sync.refresh(path, base / "withdrawals.json", fetch, scheduled=True,
                                    fetch_x=lambda original: [], verify_zenn=verify)
            for code in (404, 503):
                checked = []
                def verify(url):
                    checked.append(url)
                    if url == pending["url"]:
                        raise HTTPError(url, code, "", {}, None)
                report = run(verify)
                self.assertIn(pending["url"], checked)
                self.assertEqual(report["sources"]["zenn"]["pending"], [{"url": pending["url"], "reason": f"HTTP {code}"}])
                self.assertEqual(report["expected"], [{"platform": "zenn", "url": published["url"]}])
                self.assertEqual(json.loads(path.read_text()), [published])
            checked = []
            self.assertEqual(run(checked.append)["sources"]["zenn"]["added"], 1)
            self.assertEqual(checked, [pending["url"]])
            items.clear()
            run(self.fail)
            self.assertEqual(json.loads(path.read_text()), [published, pending])

    def test_public_zenn_article_requires_matching_canonical_and_published_status_if_present(self):
        url = "https://zenn.dev/atopos/articles/example"
        for canonical, state, expected in ((url, "published", True), (url, None, True),
                                           (url + "-other", "published", False), (url, "draft", False)):
            with self.subTest(canonical=canonical, state=state):
                payload = json.dumps({"props": {"pageProps": {"article": {"status": state}}}})
                html = f'<link rel="canonical" href="{canonical}"><script id="__NEXT_DATA__">{payload}</script>'
                response = BytesIO(html.encode())
                response.status = 200
                response.headers = Message()
                response.headers["Content-Type"] = "text/html; charset=utf-8"
                with patch.object(sync.urllib.request, "build_opener") as opener:
                    opener.return_value.open.return_value = response
                    if expected:
                        sync.verify_zenn_article(url)
                    else:
                        with self.assertRaises(sync.ArticleUnavailable):
                            sync.verify_zenn_article(url)

    def test_scheduled_medium_atomic_and_unconfigured_x(self):
        from x_publications import NotConfigured
        def fetch(feed):
            if feed == MEDIUM:
                raise ValueError("invalid publication channel")
            return {AUTHOR: [record("medium", ALIAS)], NOTE: [record()]}.get(feed, [])
        def unconfigured(_):
            raise NotConfigured("missing token")
        with tempfile.TemporaryDirectory() as directory:
            base = Path(directory)
            path = base / "registry.json"
            path.write_text("[]", encoding="utf-8")
            result = sync.refresh(path, base / "withdrawals.json", fetch, scheduled=True, fetch_x=unconfigured)
            self.assertEqual(result["sources"]["x"]["status"], "unconfigured")
            self.assertEqual(result["sources"]["medium"]["status"], "failed")
            self.assertEqual(result["sources"]["zenn"]["status"], "ok")
            self.assertEqual(json.loads(path.read_text()), [record()])

    def test_scheduled_all_sources_down_preserves_registry_and_reports_failure(self):
        def down(_):
            raise OSError("fixture unavailable")
        with tempfile.TemporaryDirectory() as directory:
            base = Path(directory)
            path, report = base / "registry.json", base / "report.json"
            path.write_bytes(b" [] \n")
            with self.assertRaisesRegex(RuntimeError, "retained the previous registry"):
                sync.refresh(path, base / "withdrawals.json", down, scheduled=True, fetch_x=down, report=report)
            self.assertEqual(path.read_bytes(), b" [] \n")
            results = json.loads(report.read_text())
            self.assertEqual(results["expected"], [])
            self.assertEqual([source["status"] for source in results["sources"].values()], ["failed"] * 4)

    def test_edited_x_post_records_latest_version_and_preserves_curated_metadata(self):
        original = record("x", "https://x.com/AtoposDB/status/123", title="Curated post", source="editorial")
        edited = {**original, "source": "x-api", "title": "New X text", "xLatestId": "124"}
        identity = sync.key("x", original["url"])
        self.assertEqual(sync.reconcile([original], {identity: edited}, set()), [{**original, "xLatestId": "124"}])
        self.assertEqual(sync.diagnostic(OSError("X API returned HTTP 429")), "HTTP 429")
        self.assertEqual(sync.diagnostic(OSError("untrusted remote contents")), "OSError")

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
