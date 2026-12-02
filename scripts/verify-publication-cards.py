"""Check that discovered editions have exactly one primary card on the deployed page."""

from collections import Counter
from html.parser import HTMLParser
import json
from pathlib import Path
import sys


class PublicationCards(HTMLParser):
    def __init__(self):
        super().__init__()
        self.platform = None
        self.cards = Counter()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        classes = attrs.get("class", "").split()
        if tag == "article" and "publication-card" in classes:
            self.platform = attrs["data-platform"]
        if tag == "a" and self.platform and "publication-main" in classes:
            self.cards[self.platform, attrs["href"]] += 1

    def handle_endtag(self, tag):
        if tag == "article":
            self.platform = None


def verify(html, expected):
    page = PublicationCards()
    page.feed(html)
    page.close()
    for record in expected:
        key = record["platform"], record["url"]
        count = page.cards[key]
        if count != 1:
            raise ValueError(f"Expected one {key[0]} card for {key[1]}, found {count}")


if __name__ == "__main__":
    page, report = map(Path, sys.argv[1:])
    expected = json.loads(report.read_text())["expected"]
    verify(page.read_text(), expected)
    print(f"Verified {len(expected)} discovered editions against their public platform cards.")
