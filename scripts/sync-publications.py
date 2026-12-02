#!/usr/bin/env python3
"""Refresh the selected public Insights registry using official RSS only."""
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

REGISTRY = Path(__file__).resolve().parent / "publications.json"
FEEDS = [
    ("zenn", "https://zenn.dev/atopos/feed?all=1", "Engineering"),
    ("note", "https://note.com/atoposdb/rss", "Essay"),
    ("medium", "https://medium.com/feed/atoposdb", "Essay"),
    ("medium", "https://medium.com/feed/lateral-thinking-machines", "Essay"),
    ("medium", "https://lateralthinkingmachines.medium.com/feed", "Essay"),
]
MAX_BYTES = 2_000_000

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
        u = urllib.parse.urlsplit(value.strip())
        if u.scheme != "https" or u.username or u.password or u.port:
            return None
    except ValueError:
        return None
    host, path = (u.hostname or "").lower(), u.path.rstrip("/")
    if platform == "zenn":
        valid = host == "zenn.dev" and bool(re.fullmatch(r"/atopos/articles/[a-z0-9-]+", path, re.I))
    elif platform == "note":
        valid = host == "note.com" and bool(re.fullmatch(r"/atoposdb/n/[a-z0-9]+", path, re.I))
    elif platform == "medium":
        valid = ((host == "medium.com" and bool(re.fullmatch(r"/(?:atoposdb|lateral-thinking-machines)/[a-z0-9-]+", path, re.I)))
                 or (host == "lateralthinkingmachines.medium.com" and bool(re.fullmatch(r"/[a-z0-9-]+", path, re.I))))
    elif platform == "x":
        valid = host == "x.com" and bool(re.fullmatch(r"/atoposdb/status/\d+", path, re.I))
        path = path.lower()
    else:
        valid = False
    return urllib.parse.urlunsplit(("https", host, path, "", "")) if valid else None

def key(platform, url):
    address = canonical(platform, url) or url
    if platform == "medium":
        match = re.search(r"-([0-9a-f]{8,})$", address, re.I)
        if match:
            return platform, match.group(1).lower()
    return platform, address

def date_value(value):
    try:
        parsed = parsedate_to_datetime(value)
    except (TypeError, ValueError, OverflowError):
        try:
            parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
        except (ValueError, AttributeError):
            return None
    if parsed is None or parsed.tzinfo is None:
        return None
    return parsed.astimezone(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")

def language(title, description, declared):
    if re.search(r"[\u3040-\u30ff]", title + description):
        return "ja"
    tag = (declared or "").strip().lower().split("-")[0]
    return tag if tag in ("en", "ja") else "und"

def parse_feed(platform, kind, raw):
    if len(raw) > MAX_BYTES or b"<!DOCTYPE" in raw.upper() or b"<!ENTITY" in raw.upper():
        raise ValueError("Unsupported or oversized XML")
    root = ET.fromstring(raw)
    if root.tag != "rss":
        raise ValueError("Expected RSS")
    channel = root.find("channel")
    if channel is None:
        raise ValueError("Missing channel")
    items = []
    for item in channel.findall("item"):
        address = canonical(platform, item.findtext("link", ""))
        title = plain(item.findtext("title", ""), 250)
        date = date_value(item.findtext("pubDate", ""))
        if not address or not title or not date:
            continue
        description = plain(item.findtext("description", ""), 220)
        items.append({"platform": platform, "title": title, "description": description,
                      "url": address, "publishedAt": date,
                      "lang": language(title, description, item.findtext("language", channel.findtext("language", ""))),
                      "type": kind, "topics": [], "source": "rss"})
    return items

def collect(platform, url, kind):
    request = urllib.request.Request(url, headers={"User-Agent": "LateralThinkingMachines-Insights/1.0",
                                                   "Accept": "application/rss+xml, application/xml, text/xml"})
    with urllib.request.urlopen(request, timeout=15) as response:
        if urllib.parse.urlsplit(response.geturl()).scheme != "https":
            raise ValueError("Non-HTTPS redirect")
        return parse_feed(platform, kind, response.read(MAX_BYTES + 1))

def main():
    original = json.loads(REGISTRY.read_text(encoding="utf-8"))
    index = {key(e["platform"], e["url"]): e for e in original}
    added = 0
    failures = 0
    for platform, feed, kind in FEEDS:
        try:
            items = collect(platform, feed, kind)
        except Exception as exc:
            failures += 1
            print(f"::warning::Feed unavailable: {feed} ({type(exc).__name__}); existing entries retained.")
            continue
        print(f"{feed}: {len(items)} eligible entries")
        for item in items:
            identity = key(platform, item["url"])
            if identity not in index:
                index[identity] = item
                added += 1
    if added:
        REGISTRY.write_text(json.dumps(list(index.values()), ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Added {added} entries; {failures} failed feeds. Curated and historical records retained.")
    if failures == len(FEEDS):
        raise SystemExit(1)

if __name__ == "__main__":
    main()
