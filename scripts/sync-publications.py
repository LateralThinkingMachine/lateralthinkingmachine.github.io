#!/usr/bin/env python3
"""Synchronize public RSS editions with the Insights publication registry."""
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from html.parser import HTMLParser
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
    "https://zenn.dev/atopos/feed?all=1": ("zenn", "Engineering", "https://zenn.dev/atopos"),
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
        old_date, new_date = record["publishedAt"], item["publishedAt"]
        # Enrich a verified calendar date only when the feed confirms the same UTC day.
        if old_date == new_date[:10]:
            record["publishedAt"] = new_date
        if record.get("source") == "rss":
            for field in ("title", "description", "url"):
                record[field] = item[field]
            if record.get("lang") == "und":
                record["lang"] = item["lang"]
            record["publishedAt"] = min(record["publishedAt"], new_date)
        elif item["title"] != record["title"]:
            print(f"Editorial title differs from the feed; review {record['url']}")
    return list(index.values())


def refresh(path=REGISTRY, withdrawals=WITHDRAWALS, fetch=collect):
    original = json.loads(path.read_text(encoding="utf-8"))
    suppressed = json.loads(withdrawals.read_text(encoding="utf-8")) if withdrawals.exists() else []
    withdrawn = {key(e["platform"], e["url"]) for e in suppressed}
    incoming = {}
    failures = 0
    for feed in FEEDS:
        try:
            items = fetch(feed)
        except (OSError, ValueError, ET.ParseError, urllib.error.URLError) as exc:
            failures += 1
            print(f"Feed failed ({type(exc).__name__}): {feed} — {str(exc)[:200]}")
            continue
        print(f"{feed}: {len(items)} eligible editions")
        for item in items:
            identity = key(item["platform"], item["url"])
            if identity in incoming:
                # Medium can report the later publication placement date for the same author story.
                incoming[identity]["publishedAt"] = min(incoming[identity]["publishedAt"], item["publishedAt"])
            else:
                incoming[identity] = item.copy()
    if failures:
        raise RuntimeError(f"{failures} feed(s) failed; retained the previous registry")

    updated = reconcile(original, incoming, withdrawn)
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


if __name__ == "__main__":
    refresh()
