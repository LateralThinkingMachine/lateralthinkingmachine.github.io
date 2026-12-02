from pathlib import Path
import runpy
import unittest

verify = runpy.run_path(str(Path(__file__).resolve().parents[1] / "scripts/verify-publication-cards.py"))["verify"]


class PublicationCardVerification(unittest.TestCase):
    def test_primary_link_on_correct_platform_exactly_once(self):
        url = "https://zenn.dev/atopos/articles/example"
        card = f'<article class="publication-card" data-platform="zenn"><a class="publication-main" href="{url}">Post</a></article>'
        expected = [{"platform": "zenn", "url": url}]
        verify(card, expected)
        for wrong in (card.replace('data-platform="zenn"', 'data-platform="note"'),
                      card.replace('class="publication-main"', ''), card + card):
            with self.subTest(html=wrong), self.assertRaises(ValueError):
                verify(wrong, expected)
