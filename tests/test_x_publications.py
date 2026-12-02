import os
from pathlib import Path
import sys
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import x_publications as x


ACCOUNT = {"data": {"id": "123", "username": "atoposdb", "protected": False}}
POST = {"id": "900", "author_id": "123", "created_at": "2026-11-30T11:13:51+09:00",
        "lang": "ja", "text": "記憶の更新\n  記憶を  更新する。"}


def timeline(posts, next_token=None):
    meta = {"result_count": len(posts)}
    if next_token:
        meta["next_token"] = next_token
    return {"data": posts, "meta": meta}


class XPublicationTests(unittest.TestCase):
    def test_missing_credentials_make_no_requests(self):
        with patch.dict(os.environ, {"X_BEARER_TOKEN": ""}), patch.object(x, "request_json") as get:
            with self.assertRaises(x.NotConfigured):
                x.collect_posts([])
            get.assert_not_called()

    def test_http_diagnostics_include_only_status(self):
        for status in (401, 402, 403, 429):
            with self.subTest(status=status), patch.object(x.urllib.request, "build_opener") as opener:
                opener.return_value.open.side_effect = x.urllib.error.HTTPError(
                    "https://api.x.com", status, "sensitive fixture", {}, None)
                with self.assertRaisesRegex(OSError, f"^X API returned HTTP {status}$"):
                    x.request_json("users/by/username/AtoposDB", {}, "test-credential")

    @patch.dict(os.environ, {"X_BEARER_TOKEN": "fixture"})
    def test_pagination_identity_normalization_and_incremental_reads(self):
        original = [{"platform": "x", "url": "https://x.com/AtoposDB/status/100"}]
        responses = iter([ACCOUNT, timeline([POST], "next"), timeline([
            dict(POST, id="950", edit_history_post_ids=["790", "950"], lang="unknown",
                 text="Truncated text…", note_post={"text": "Edited full post\nFull paragraph."})])])
        calls = []

        def fetch(path, query, token):
            calls.append((path, query.copy()))
            return next(responses)

        with patch.object(x, "request_json", fetch):
            first, edited = x.collect_posts(original)
        self.assertEqual(calls[1][1]["since_id"], "100")
        self.assertIn("note_post", calls[1][1]["post.fields"])
        self.assertEqual(calls[1][1]["expansions"], "author_id")
        self.assertEqual(calls[2][0], "users/123/tweets")
        self.assertEqual(calls[2][1]["pagination_token"], "next")
        self.assertEqual(calls[2][1]["exclude"], "retweets,replies")
        self.assertEqual(first["publishedAt"], "2026-11-30T02:13:51Z")
        self.assertEqual((first["title"], first["description"]), ("記憶の更新", "記憶を 更新する。"))
        self.assertEqual((first["lang"], first["source"]), ("ja", "x-api"))
        self.assertEqual(edited["url"], "https://x.com/AtoposDB/status/790")
        self.assertEqual(edited["xLatestId"], "950")
        self.assertEqual((edited["title"], edited["description"]), ("Edited full post", "Full paragraph."))
        self.assertEqual(edited["lang"], "und")
        with patch.object(x, "request_json", side_effect=[ACCOUNT, {"meta": {"result_count": 0}}]) as get:
            self.assertEqual(x.collect_posts([*original, first, edited]), [])
            self.assertEqual(get.call_args.args[1]["since_id"], "950")

    def test_legacy_long_text_and_edit_history(self):
        edited = x.edition(dict(POST, id="901", edit_history_tweet_ids=["900", "901"],
                                note_tweet={"text": "Full text\nA longer thought."}), "123")
        self.assertEqual(edited["url"], "https://x.com/AtoposDB/status/900")
        self.assertEqual((edited["title"], edited["description"]), ("Full text", "A longer thought."))
        self.assertEqual(edited["xLatestId"], "901")

    @patch.dict(os.environ, {"X_BEARER_TOKEN": "fixture"})
    def test_unknown_or_protected_account_is_rejected(self):
        for fields in ({"username": "other"}, {"protected": True}, {"id": "wrong"}):
            with self.subTest(fields=fields), patch.object(x, "request_json", return_value={
                    "data": {**ACCOUNT["data"], **fields}}) as get:
                with self.assertRaises(ValueError):
                    x.collect_posts([])
                self.assertEqual(get.call_count, 1)

    @patch.dict(os.environ, {"X_BEARER_TOKEN": "fixture"})
    def test_failed_later_page_discards_partial_results(self):
        for bad_page in (timeline([dict(POST, author_id="456")]), timeline([], "next"),
                         {"meta": {"result_count": 1}}, timeline([dict(POST, created_at="today")])):
            with self.subTest(page=bad_page), patch.object(x, "request_json",
                    side_effect=[ACCOUNT, timeline([POST], "next"), bad_page]):
                with self.assertRaises(ValueError):
                    x.collect_posts([])


if __name__ == "__main__":
    unittest.main()
