#!/usr/bin/env python3
"""Synchronize public platform editions with the Insights publication registry."""
import argparse
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from html.parser import HTMLParser
import http.client
import json
from pathlib import Path
import re
import tempfile
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

REGISTRY = Path(__file__).with_name("publications.json")
WITHDRAWALS = Path(__file__).with_name("publication-withdrawals.json")
# Source order gives the author's feed precedence over publication copies.
FEEDS = {
    "https://zenn.dev/atopos/feed": ("zenn", "Engineering", "https://zenn.dev/atopos"),
    "https://note.com/atoposdb/rss": ("note", "Essay", "https://note.com/atoposdb"),
    "https://lateralthinkingmachines.medium.com/feed": (
        "medium", "Essay", "https://medium.com/@lateralthinkingmachines"),
    "https://medium.com/feed/atoposdb": ("medium", "Essay", "https://medium.com/atoposdb"),
    "https://medium.com/feed/lateral-thinking-machines": (
        "medium", "Essay", "https://medium.com/lateral-thinking-machines"),
}
MAX_BYTES = 2_000_000
MEDIUM_STORY = r"(?:[a-z0-9-]+-)?([0-9a-f]{12})"


class Text(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts = []
        self.skip = 0

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"):
            self.skip += 1
        elif not self.skip and tag in ("p", "div", "br", "li", "h1", "h2", "h3"):
            self.parts.append(" ")

    def handle_endtag(self, tag):
        if tag in ("script", "style") and self.skip:
            self.skip -= 1
        elif not self.skip and tag in ("p", "div", "li"):
            self.parts.append(" ")

    def handle_data(self, data):
        if not self.skip:
            self.parts.append(data)


def plain(value, limit):
    parser = Text()
    parser.feed(value or "")
    parser.close()
    result = " ".join("".join(parser.parts).split())
    return result if len(result) <= limit else result[:limit - 1].rstrip() + "…"


def canonical(platform, value):
    try:
        url = urllib.parse.urlsplit(value.strip())
        if url.scheme != "https" or url.netloc.lower() != url.hostname:
            return None
    except (AttributeError, ValueError):
        return None
    host, path = url.hostname, url.path.rstrip("/")
    if platform == "zenn":
        valid = host == "zenn.dev" and re.fullmatch(r"/atopos/articles/[a-z0-9-]+", path)
    elif platform == "note":
        valid = host == "note.com" and re.fullmatch(r"/atoposdb/n/n[a-z0-9]+", path)
    elif platform == "medium":
        valid = (
            host == "medium.com" and re.fullmatch(
                r"/(?:atoposdb|lateral-thinking-machines|@lateralthinkingmachines)/" + MEDIUM_STORY, path, re.I)
            or host == "lateralthinkingmachines.medium.com" and re.fullmatch("/" + MEDIUM_STORY, path, re.I))
    elif platform == "x":
        path = path.lower()
        valid = host == "x.com" and re.fullmatch(r"/atoposdb/status/[0-9]+", path)
    else:
        valid = False
    return urllib.parse.urlunsplit(("https", host, path, "", "")) if valid else None


def key(platform, url):
    address = canonical(platform, url)
    if not address:
        raise ValueError(f"Invalid {platform} publication URL")
    if platform == "medium":
        return platform, address[-12:].lower()
    return platform, address


def date_value(value):
    try:
        try:
            parsed = parsedate_to_datetime(value)
        except (TypeError, ValueError):
            parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
        if parsed is not None and parsed.tzinfo:
            return parsed.astimezone(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")
    except (ValueError, OverflowError, AttributeError):
        pass
    return None


def language(value):
    # A channel's interface language and an article's writing system are insufficient evidence.
    value = (value or "").strip().lower()
    return value if re.fullmatch(r"[a-z]{2,3}(?:-[a-z]{4})?(?:-(?:[a-z]{2}|[0-9]{3}))?", value) else "und"


def parse_feed(feed, raw):
    if len(raw) > MAX_BYTES:
        raise ValueError("RSS exceeds the size limit")
    xml = raw.decode("utf-8-sig")
    if "\0" in xml or re.search(r"<!\s*(?:DOCTYPE|ENTITY)\b", xml, re.I):
        raise ValueError("Unsupported XML encoding or declaration")
    root = ET.fromstring(xml)
    if root.tag != "rss":
        raise ValueError("Expected RSS")
    channel = root.find("./channel")
    platform, kind, expected = FEEDS[feed]
    if channel is None or channel.findtext("link", "").split("?")[0].rstrip("/") != expected:
        raise ValueError("Unexpected RSS channel identity")
    items = []
    for item in channel.findall("item"):
        address = canonical(platform, item.findtext("link", ""))
        if not address:
            continue  # Account feeds can also reference other authors or non-article destinations.
        title = plain(item.findtext("title"), 250)
        date = date_value(item.findtext("pubDate"))
        if not title or not date:
            raise ValueError(f"Missing title or valid publication timestamp for {address}")
        description = item.findtext("description") or item.findtext("{http://purl.org/rss/1.0/modules/content/}encoded")
        declared = (item.findtext("language") or item.findtext("{http://purl.org/dc/elements/1.1/}language")
                    or item.get("{http://www.w3.org/XML/1998/namespace}lang"))
        items.append({"platform": platform, "title": title, "description": plain(description, 220),
                      "url": address, "publishedAt": date, "lang": language(declared),
                      "type": kind, "topics": [], "source": "rss"})
    return items


class FeedRedirects(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        # Only follow an equivalent URL for the same configured feed.
        if newurl.rstrip("/") != req.full_url.rstrip("/"):
            raise ValueError("Feed redirected away from its configured endpoint")
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def collect(feed):
    request = urllib.request.Request(feed, headers={"User-Agent": "LateralThinkingMachines-Insights/1.0",
                                                     "Accept": "application/rss+xml, application/xml, text/xml"})
    with urllib.request.build_opener(FeedRedirects()).open(request, timeout=20) as response:
        return parse_feed(feed, response.read(MAX_BYTES + 1))


class ArticleMetadata(HTMLParser):
    def __init__(self):
        super().__init__()
        self.canonicals = set()
        self.in_page_data = False
        self.status = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "link" and "canonical" in (attrs.get("rel") or "").lower().split():
            self.canonicals.add(attrs.get("href"))
        if tag == "script":
            self.in_page_data = attrs.get("id") == "__NEXT_DATA__"

    def handle_data(self, value):
        if self.in_page_data:
            article = json.loads(value)
            for name in ("props", "pageProps", "article"):
                article = article.get(name) if isinstance(article, dict) else None
            if isinstance(article, dict):
                self.status = article.get("status")

    def handle_endtag(self, tag):
        if tag == "script":
            self.in_page_data = False


class ArticleUnavailable(ValueError):
    """A bounded, locally generated article verification diagnostic."""


def verify_zenn_article(url):
    if canonical("zenn", url) != url:
        raise ArticleUnavailable("Unexpected article address")
    request = urllib.request.Request(url, headers={"User-Agent": "LateralThinkingMachines-Insights/1.0",
                                                   "Accept": "text/html"})
    with urllib.request.build_opener(FeedRedirects()).open(request, timeout=15) as response:
        if response.status != 200 or response.headers.get_content_type() != "text/html":
            raise ArticleUnavailable("Expected a public HTML article")
        body = response.read(8_000_001)
    if len(body) > 8_000_000:
        raise ArticleUnavailable("Article exceeds the verification size limit")
    metadata = ArticleMetadata()
    metadata.feed(body.decode("utf-8-sig"))
    metadata.close()
    if metadata.canonicals != {url}:
        raise ArticleUnavailable("Canonical URL does not match the public article")
    if metadata.status is not None and metadata.status != "published":
        raise ArticleUnavailable("Article status is not published")


SOURCE_ERRORS = (ValueError, OSError, ET.ParseError, http.client.HTTPException)


def diagnostic(exc):
    if isinstance(exc, urllib.error.HTTPError):
        exc.close()
        return f"HTTP {exc.code}"
    if isinstance(exc, ArticleUnavailable):
        return str(exc)
    match = re.fullmatch(r"X API returned HTTP (\d{3})", str(exc)) if isinstance(exc, OSError) else None
    return f"HTTP {match[1]}" if match else type(exc).__name__


def reconcile(original, incoming, withdrawn):
    index = {}
    for record in original:
        identity = key(record["platform"], record["url"])
        if identity in index:
            raise ValueError(f"Duplicate registry edition: {identity}")
        if identity not in withdrawn:
            index[identity] = record.copy()

    for identity, item in incoming.items():
        if identity in withdrawn:
            continue
        if identity not in index:
            index[identity] = item
            continue
        record = index[identity]
        if item.get("source") == "x-api" and "xLatestId" in item:
            record["xLatestId"] = item["xLatestId"]
        old_date, new_date = record["publishedAt"], item["publishedAt"]
        # Enrich a verified calendar date only when the feed confirms the same UTC day.
        if old_date == new_date[:10]:
            record["publishedAt"] = new_date
        if record.get("source") in ("rss", "x-api"):
            for field in ("title", "description", "url"):
                record[field] = item[field]
            if record.get("lang") == "und":
                record["lang"] = item["lang"]
            record["publishedAt"] = min(record["publishedAt"], new_date)
        elif item["title"] != record["title"]:
            print(f"Editorial title differs from the feed; review {record['url']}")
    return list(index.values())


def index_items(platform, items):
    indexed = {}
    for item in items:
        if item["platform"] != platform:
            raise ValueError("Unexpected publication platform")
        identity = key(platform, item["url"])
        if identity in indexed:
            # A Medium story can have a later placement date in its publication feed.
            indexed[identity]["publishedAt"] = min(indexed[identity]["publishedAt"], item["publishedAt"])
        else:
            indexed[identity] = item.copy()
    return indexed


def collect_rss(platform, fetch):
    items = []
    for feed, (source, _, _) in FEEDS.items():
        if source != platform:
            continue
        records = fetch(feed)
        print(f"{feed}: {len(records)} eligible editions")
        items.extend(records)
    return items


def write_registry(path, original, updated):
    if updated == original:
        print(f"Registry current: {len(original)} external editions")
        return
    with tempfile.NamedTemporaryFile("w", dir=path.parent, delete=False, encoding="utf-8") as out:
        temporary = Path(out.name)
        try:
            json.dump(updated, out, ensure_ascii=False, indent=2)
            out.write("\n")
            out.close()
            temporary.chmod(path.stat().st_mode & 0o777)
            temporary.replace(path)
        finally:
            temporary.unlink(missing_ok=True)
    print(f"Updated registry: {len(original)} → {len(updated)} external editions")


def refresh(path=REGISTRY, withdrawals=WITHDRAWALS, fetch=collect, *, scheduled=False,
            fetch_x=None, report=None, verify_zenn=verify_zenn_article):
    original = json.loads(path.read_text(encoding="utf-8"))
    previous = {key(e["platform"], e["url"]): e for e in original}
    suppressed = json.loads(withdrawals.read_text(encoding="utf-8")) if withdrawals.exists() else []
    withdrawn = {key(e["platform"], e["url"]) for e in suppressed}
    platforms = list(dict.fromkeys(platform for platform, _, _ in FEEDS.values()))
    if scheduled:
        from x_publications import NotConfigured, collect_posts
        fetch_x = fetch_x or collect_posts
        platforms.append("x")

    incoming = {}
    sources = {}
    for platform in platforms:
        result = {"status": "ok", "discovered": 0, "added": 0, "updated": 0}
        sources[platform] = result
        try:
            items = fetch_x(original) if platform == "x" else collect_rss(platform, fetch)
            indexed = index_items(platform, items)
        except SOURCE_ERRORS as exc:
            if platform == "x" and isinstance(exc, NotConfigured):
                result.update(status="unconfigured", reason="X_BEARER_TOKEN is not configured")
            else:
                # Only expose bounded diagnostics; response bodies and credentials stay out of logs.
                result.update(status="failed", reason=diagnostic(exc))
            print(f"{platform}: {result['status']} ({result['reason']})")
            continue
        result["discovered"] = len(indexed)
        print(f"{platform}: {len(indexed)} unique editions discovered")
        if scheduled and platform == "zenn":
            for identity, candidate in list(indexed.items()):
                if identity in previous or identity in withdrawn:
                    continue
                url = candidate["url"]
                try:
                    verify_zenn(url)
                except SOURCE_ERRORS as exc:
                    reason = diagnostic(exc)
                    result.setdefault("pending", []).append({"url": url, "reason": reason})
                    print(f"zenn: pending {url} ({reason})")
                    del indexed[identity]
        incoming.update(indexed)

    failed = sum(row["status"] != "ok" for row in sources.values())
    retained = failed == len(sources) or (failed > 0 and not scheduled)
    expected = []
    if not retained:
        updated = reconcile(original, incoming, withdrawn)
        for entry in updated:
            platform = entry["platform"]
            identity = key(platform, entry["url"])
            if identity not in incoming:
                continue
            expected.append({"platform": platform, "url": entry["url"]})
            if identity not in previous:
                sources[platform]["added"] += 1
            elif previous[identity] != entry:
                sources[platform]["updated"] += 1
        write_registry(path, original, updated)
    result = {"sources": sources, "expected": expected}
    if report:
        report.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    if retained:
        raise RuntimeError(f"{failed} platform(s) unavailable; retained the previous registry")
    return result


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--scheduled", action="store_true",
                        help="collect X and publish successful platforms independently")
    parser.add_argument("--report", type=Path, help="write machine-readable collection and verification results")
    args = parser.parse_args()
    refresh(scheduled=args.scheduled, report=args.report)
