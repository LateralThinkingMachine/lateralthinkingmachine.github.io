"""Read public original posts from the AtoposDB account with X API v2."""

from datetime import datetime, timezone
import json
import os
import re
import urllib.error
import urllib.parse
import urllib.request


HANDLE = "AtoposDB"
ID = re.compile(r"[1-9][0-9]{0,18}")
POST_URL = re.compile(r"https://x\.com/atoposdb/status/([1-9][0-9]{0,18})", re.I)


class NotConfigured(ValueError):
    """The workflow has no X API credential."""


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        raise ValueError("Unexpected X API redirect")


def request_json(path, query, token):
    address = f"https://api.x.com/2/{path}?" + urllib.parse.urlencode(query)
    request = urllib.request.Request(address, headers={
        "Authorization": f"Bearer {token}", "Accept": "application/json",
    })
    try:
        with urllib.request.build_opener(NoRedirect()).open(request, timeout=15) as response:
            contents = response.read(4_000_001)
    except urllib.error.HTTPError as exc:
        raise OSError(f"X API returned HTTP {exc.code}") from None
    if len(contents) > 4_000_000:
        raise ValueError("X API response exceeds the size limit")
    data = json.loads(contents)
    if not isinstance(data, dict) or data.get("errors"):
        raise ValueError("X API returned an incomplete response")
    return data


def excerpt(text, limit):
    return text if len(text) <= limit else text[:limit - 1].rstrip() + "…"


def edition(post, account_id):
    if not isinstance(post, dict) or post.get("author_id") != account_id:
        raise ValueError("Unexpected X post author")
    post_id = post.get("id")
    history = post.get("edit_history_post_ids", post.get("edit_history_tweet_ids", [post_id]))
    if (not isinstance(history, list) or not history or history[-1] != post_id or
            not all(isinstance(i, str) and ID.fullmatch(i) for i in history)):
        raise ValueError("Invalid X post identity")
    # The first version's permalink identifies the same post after an edit.
    url = f"https://x.com/{HANDLE}/status/{history[0]}"
    note = post.get("note_post", post.get("note_tweet"))
    text = note.get("text") if isinstance(note, dict) else post.get("text")
    if not isinstance(text, str) or not text.strip():
        raise ValueError("Missing X post text")
    lines = [" ".join(line.split()) for line in text.splitlines() if line.strip()]
    title = excerpt(lines[0], 100)
    summary = " ".join(lines[1:]) if title == lines[0] else " ".join(lines)
    try:
        timestamp = datetime.fromisoformat(post["created_at"].replace("Z", "+00:00"))
        if timestamp.tzinfo is None:
            raise ValueError
    except (AttributeError, KeyError, ValueError):
        raise ValueError("Invalid X post timestamp") from None
    lang = post.get("lang")
    result = {"platform": "x", "title": title, "description": excerpt(summary, 220),
              "url": url, "publishedAt": timestamp.astimezone(timezone.utc).isoformat(
                  timespec="seconds").replace("+00:00", "Z"),
              "lang": lang if isinstance(lang, str) and re.fullmatch("[a-z]{2,3}", lang) else "und",
              "type": "Short post", "topics": [], "source": "x-api"}
    if post_id != history[0]:
        result["xLatestId"] = post_id
    return result


def collect_posts(original):
    token = os.environ.get("X_BEARER_TOKEN", "").strip()
    if not token:
        raise NotConfigured("Configure the X_BEARER_TOKEN Actions secret to import @AtoposDB posts")
    if not re.fullmatch("[!-~]+", token):
        raise ValueError("Invalid X API credential format")

    result = request_json(f"users/by/username/{HANDLE}", {"user.fields": "protected"}, token)
    account = result.get("data")
    if (not isinstance(account, dict) or str(account.get("username")).lower() != HANDLE.lower()
            or account.get("protected") is not False or not ID.fullmatch(str(account.get("id")))):
        raise ValueError("X did not return the public @AtoposDB account")
    account_id = account["id"]
    query = {"max_results": 25, "exclude": "retweets,replies", "expansions": "author_id",
             "post.fields": "created_at,lang,note_post"}
    known_ids = []
    for row in original:
        if row.get("platform") == "x" and (match := POST_URL.fullmatch(row["url"])):
            latest = row.get("xLatestId", match[1])
            if not isinstance(latest, str) or not ID.fullmatch(latest) or int(latest) < int(match[1]):
                raise ValueError("Invalid saved X edit ID")
            known_ids.append(int(latest))
    if known_ids:
        query["since_id"] = str(max(known_ids))

    editions = []
    seen_tokens = set()
    while True:
        page = request_json(f"users/{account_id}/tweets", query, token)
        meta, posts = page.get("meta"), page.get("data", [])
        if not isinstance(meta, dict) or not isinstance(posts, list) or meta.get("result_count") != len(posts):
            raise ValueError("Invalid X timeline page")
        editions.extend(edition(post, account_id) for post in posts)
        next_token = meta.get("next_token")
        if next_token is None:
            return editions
        if not isinstance(next_token, str) or not next_token or next_token in seen_tokens:
            raise ValueError("Invalid X pagination token")
        seen_tokens.add(next_token)
        query["pagination_token"] = next_token
