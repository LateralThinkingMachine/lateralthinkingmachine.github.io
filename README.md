# Lateral Thinking Machines

The public landing page for Lateral Thinking Machines, AtoposDB, and Enny. A small static website hosted on GitHub Pages, with no runtime dependencies, external fonts, analytics, or third-party scripts. A dependency-free Node script generates the sixteen homepage and overview pages across eight languages before publication. The English research index lives at `/research/`, with the economics article at `/research/ai-memory-economics/`, the comparative landscape at `/research/ai-memory-landscape/` and the controlled recall essay at `/research/controlled-recall-memory-policy/`. The old `/research/ai-memory/` page redirects to the landscape; its versioned downloads keep their existing URLs. Small client-side scripts provide the expandable header, rotating hero messages, and Enny's optional cursor response.

The homepage opens with “When evidence changes, see which decisions need review.” It then rotates through the original thirteen guiding messages, for fourteen messages in total. Its product definition and in-development badge remain visible beside the banner. The reading order is the centered hero, an explicitly illustrative five-step correction walkthrough, the AtoposDB and Enny product overview, a six-card capability grid, the research entry point, development status, and concrete next steps. Lateral Thinking Machines is the organization; AtoposDB is the native temporal graph database and workspace being developed; Enny is the planned memory companion and mascot.

The capability grid follows the user’s Relate cookbook reference: three columns on wide screens, two at 1000px and below, one at 600px and below. Cards use monochrome vector icons, adjoining thin borders, left-aligned copy, equal heights within each row, and flexible heights for translations. Each whole card is a native link named by its visible heading, description and action and leads to a real section in that language’s technical overview. The product pair retains its borderless, centered treatment.

The technical overview lives at `/overview/` and at `/<locale>/overview/` for the other seven languages. Its `#technical-example` section presents proposed records and four separate expected answers: the current record, the earlier recorded-time view, captured input at the model boundary, and recorded dependent work requiring review. It states capture, retention, current-permission, and integration limits beside the example. These are proposed semantics and illustrative data, not a released API, executed queries, or benchmark results.

The overview explains how competent systems can assemble the workflow and identifies AtoposDB's intended reduction in manual reconstruction without claiming measured superiority. It retains the six supporting topics and a native disclosure with thirteen guiding ideas. Long-form paragraphs are left-aligned. Every page includes a public-availability and development section; illustrative workflows, graph learning, and scenario capabilities must not be presented as released features or a runnable demo. Historical records do not establish what an agent understood, and access to shared evidence does not guarantee identical interpretations.

The primary action opens the translated homepage's `#correction-example`, where an estimate changes from Thursday to the following Monday after a Friday recommendation. The original reply remains attached to its source revision; the recorded recommendation becomes a review candidate; a supported subsequent session can receive the correction subject to current permissions. The secondary action opens the English AI Memory research. Links beside the example lead to the technical records and the two public X walkthroughs, with English destinations identified in other locales. Technical-overview, development, roadmap, and question links remain available. The public repository at `https://github.com/LateralThinkingMachine/atoposdb` is a documentation entry point, not an engine download.

## Development

Edit the page bodies in `templates/index.html` and `templates/overview.html`, the shared `templates/layout.html`, the copy in `locales/*.json`, and `styles.css`. Do not edit the sixteen generated `index.html` files directly. The generator shares navigation, metadata and footer rendering across both page families. Regenerate and verify before previewing or publishing:

```sh
node scripts/build.mjs
node --test tests/*.test.cjs
python3 -m unittest discover -s tests -p 'test_*.py'
```

Start a local preview from the repository root:

```sh
python3 -m http.server 8767 --bind 127.0.0.1
```

Open `http://127.0.0.1:8767`. Check desktop and mobile layouts, keyboard focus, navigation, local assets, and the 404 page before publishing. Product copy presents work in progress; only add product documentation, downloads, or capability claims when their public destinations and availability are verified.

The supplied original 6000 × 2000 banner is retained in `assets/` for social previews. The page itself uses native text and inline vector icons. Lucide icons retain the [upstream license notices](assets/LUCIDE-LICENSE.txt). The six capability icons use `refresh-cw`, `users-round`, `rotate-ccw` (with clock hands added), `radar`, `network`, and `git-fork` from [Lucide at commit 7af21af](https://github.com/lucide-icons/lucide/tree/7af21af58076e03a903bdea89b39e79f9b500d6b/icons). Each renders at its native 24-pixel size with a consistent two-pixel stroke and the same ink color as the headings.

External destinations are defined once in `scripts/external-links.mjs`. The build writes them into all sixteen localized home/overview pages, the research library and its indexed articles, Insights, and the shared 404 fallback. The header uses text links for GitHub and Medium and icons for X, note and Zenn. All five footer links pair a mark with a visible name; Medium uses a plain serif **M**. The order is GitHub, Medium, X, note, Zenn. The groups wrap on small screens, icon links have minimum 44px targets, and the links work without JavaScript. Official icon sources and notices are documented in [assets/SOCIAL-ICON-SOURCES.md](assets/SOCIAL-ICON-SOURCES.md).

The five configured destinations are `https://github.com/LateralThinkingMachine`, `https://lateralthinkingmachines.medium.com/`, `https://x.com/atoposdb`, `https://note.com/atoposdb`, and `https://zenn.dev/atopos`. To update a destination, edit its `href` in `scripts/external-links.mjs`, update the expected destinations in `tests/site.test.cjs`, and run the build. The independent research pages and 404 contain `data-social-links` groups that the build refreshes without altering their main content. Archived downloadable research documents remain historical artifacts.

The footer uses [`assets/ltm-logo-monochrome.svg`](assets/ltm-logo-monochrome.svg), a vector interpretation of the supplied brand sheet's monochrome logo: three overlapping rounded tiles with white separation lines and a rounded lowercase `ltm` wordmark, in a single navy ink. The SVG remains sharp at any resolution, and CSS preserves the lockup's proportions. Keep logo edits in the SVG source; the full-color social-preview banner is a separate supplied asset.

The browser tab icon uses [`favicon-layered-l.png`](favicon-layered-l.png), the supplied “Layered Three-Color L Icon.png” copied unchanged at 1254 × 1254 pixels with transparency. The shared page template and the 404 page reference this PNG, so all language routes use the same three-color icon. Its distinct filename separates it from the previously cached monochrome favicon.

## Header and languages

The header follows the floating pill and expandable-panel pattern from the user’s Lilly reference. Its left pill pairs a native home link on the monochrome LTM lockup with a separate hamburger disclosure; the right pill has a sharp vector globe. The white-on-dark logo in `assets/ltm-logo-light.svg` uses the same geometry as the footer logo, with separation strokes matching the header background.

`navigation.js` enhances native `<details>` disclosures. Click, Enter, and Space open the panels. The logo links to the home page in the current language. On fine pointers, hovering over the menu control opens navigation after 140 ms; leaving closes it after 220 ms unless focus remains inside. The menu remains open while crossing into its panel. Escape closes it and returns focus to its trigger; outside clicks and focus leaving the header dismiss it. Only one panel is open at a time. Reduced motion removes panel animation. Without JavaScript, both native disclosures and all language links still work. The panels are nonmodal: normal page navigation and keyboard traversal remain available.

The eight complete translations are published at these stable URLs:

| Language | Path |
| --- | --- |
| English | `/` |
| Japanese | `/ja/` |
| Simplified Chinese | `/zh-hans/` |
| Korean | `/ko/` |
| Spanish | `/es/` |
| French | `/fr/` |
| German | `/de/` |
| Brazilian Portuguese | `/pt-br/` |

The language grid identifies each language by its own name and a secondary English name or regional variant. Switching languages preserves the current page family (homepage or technical overview) and uses ordinary links; there is no IP detection, automatic redirect, third-party translation widget, or stored preference. Each translated page includes visible copy, accessible labels, search/social metadata, its own canonical URL, and reciprocal `hreflang` links. `scripts/build.mjs` validates translation-key parity and regenerates all sixteen localized pages and the sitemap. The sitemap also includes Insights, the English research index and each article listed in that index. Only translated pages have language alternates. Shared assets use root-relative URLs; in-page navigation stays in the selected language. The existing English `404.html` is the common GitHub Pages fallback.

After copy changes, run the generator and focused checks, then inspect the header and the longest headlines on desktop and mobile. Publish the generated pages with their source files in the same commit.

## Primary message and supporting ideas

The hero always starts with the translated `heroTitle`: “When evidence changes, see which decisions need review.” This primary promise also remains the accessible heading and the basis of the page metadata. The visual banner then cycles through the following thirteen translated guiding messages in this order before returning to the opening message. The six capability cards support these ideas, which also remain available as ordinary text in the technical overview's native disclosure:

1. Bring your own AI. Keep your knowledge.
2. Help agents communicate with other agents.
3. One workspace for people and AI agents.
4. Revisit past decisions with new evidence.
5. Give your agents a shared language.
6. Help agents understand each other’s context.
7. Continue the work. Keep the context.
8. Turn experience into reusable knowledge.
9. Keep decisions connected to their evidence.
10. A native temporal graph database for AI agents.
11. Memory for AI agents.
12. Help your agents understand what’s happening—and what changed.
13. Help your agents explore “what if?”

The homepage-only `headline.js` holds each message for six seconds, then uses a 240 ms fade-out before revealing the next. All fourteen messages share one CSS grid cell so the longest translation reserves space and the description and links do not move during rotation. Rotation pauses when the heading is hovered, focus is within the hero copy, the heading is offscreen, or the page is hidden. Reduced-motion preferences stop rotation on the opening message; without JavaScript, that same message remains visible. The visual messages are hidden from assistive technology so the stable primary heading is not announced repeatedly. Check the opening message, rotation, status badge, primary correction link, research link, and longest translations on desktop and mobile before publishing. Technical tables are keyboard-focusable scroll regions on narrow screens, preserving their content and row/column relationships.

## Enny mascot

[`assets/enny.png`](assets/enny.png) is the supplied transparent artwork, copied without alteration. The hero displays it in normal document flow, centered above the headline and supporting copy. It is decorative, takes no focus, and cannot cover or intercept controls. Its SVG viewBox removes transparent padding without modifying the source image.

[`enny.js`](enny.js) gives both inner eye details one shared gaze direction. SVG clips preserve the eye outlines, while the whole mascot gently leans toward the pointer. Eye travel is capped to an ellipse of five horizontal and three vertical SVG units (about 1.05 × 0.63 screen pixels at the desktop size). Body sway is capped at 7° with up to 4 px horizontal and 2.5 px vertical movement, eased over 220 ms around a lower-body pivot. The untransformed wrapper keeps pointer geometry and surrounding layout stable. Eyes never rotate independently of the body, and there is no idle animation loop.

Mouse/pen movement is supported only with a fine, hover-capable pointer. Touch and reduced-motion preferences retain the static artwork. Leaving the page, scrolling Enny out of view, hiding the page, or blurring the window restores a neutral gaze and body position. Without JavaScript, the original artwork remains visible.

Run `node --test tests/enny.test.cjs` for the focused interaction checks. For visual verification, move the pointer left, right, above, and below the hero, then outside the page. Confirm Enny leans toward it and settles back to neutral, the eyes stay attached to the face, and the wrapper and surrounding text stay anchored. Check both desktop and mobile layouts.

## Interaction audit

The [1 December 2026 interaction and state audit](docs/interaction-state-audit-2026-12-01.md) inventories the site's implicit state machines, browser-restoration rules, confirmed repairs, and archival limitations. Run `node --test tests/*.test.cjs` for the current navigation, Enny, research, and generated-site checks.

## GitHub Pages

Repository: `LateralThinkingMachine/lateralthinkingmachine.github.io`.

Publish from the `main` branch and repository root. `.nojekyll` disables Jekyll processing. Ordinary contributor pushes to `main` trigger Pages. The publication refresh workflow explicitly requests a build after an automated registry commit. The intended canonical URL is [lateralthinkingmachines.ai](https://lateralthinkingmachines.ai/).

Configure the custom domain in repository Settings → Pages before changing DNS. Once custom-domain routing is activated, `CNAME` must contain exactly `lateralthinkingmachines.ai`. Enable **Enforce HTTPS** after GitHub provisions the certificate.

## Domain routing

Both domains are managed through Squarespace. The plural domain is the GitHub Pages primary domain; the singular domain is an HTTPS-capable permanent redirect to the same landing page.

For `lateralthinkingmachines.ai`, use these web-routing records:

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `lateralthinkingmachine.github.io` |

Keep GitHub's organization-verification TXT record at `_github-pages-challenge-LateralThinkingMachine`. Replace only the conflicting Squarespace website defaults (including its old HTTPS address hints); retain unrelated email, verification, and domain-connect records.

For `lateralthinkingmachine.ai`, configure Squarespace domain forwarding for `@` and `www` to `lateralthinkingmachines.ai`, using a permanent 301 redirect, SSL enabled, and Remove paths so requests arrive at the single landing page. GitHub also redirects the plural `www` hostname to the plural apex when both DNS records are configured correctly.

After setup, verify the main domain serves the site over HTTPS, the singular domain redirects to it, the plural `www` domain redirects to it, and HTTP redirects to HTTPS. DNS and certificate provisioning can take time; saved settings alone do not prove live routing.

References: [GitHub custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site), [domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages), and [Squarespace forwarding](https://support.squarespace.com/hc/en-us/articles/214767107-Forwarding-a-domain).

## Insights publication hub

The English-language [Insights hub](https://lateralthinkingmachines.ai/insights/) brings together first-party research and publications from X, Zenn, note and Medium. The build combines the first-party Research index with external editions in `scripts/publications.json`. The library and the three recent works shown on each localized homepage use this shared registry.

Use `work` for editions of the same article and `collection` for publications on a related subject. Keep the title, language, link and date of each edition. Editors can give short X posts descriptive titles. Browse the collection with JavaScript disabled, or use the interactive filters to find an edition and share its URL.

### Publication sources

The website refreshes Zenn, X, Medium and note every four hours. It checks new Zenn articles against their public canonical pages. X discovery reads original posts from `@AtoposDB` when the repository has an `X_BEARER_TOKEN` Actions secret. Each platform can publish while another is unavailable. The build verifies discovered editions against the live Insights cards. [Research](https://lateralthinkingmachines.ai/research/) · [Zenn article feed](https://zenn.dev/atopos/feed) · [note feed](https://note.com/atoposdb/rss)

At launch, editors checked the two curated X posts against their official embeds and the Japanese note edition against its public article and feed. [Edited-message post](https://x.com/AtoposDB/status/2127223897406022002) · [Session-continuity post](https://x.com/AtoposDB/status/2127224560177287408)

The Medium author feed and AtoposDB publication feed carried the same two English essays. Their titles and article IDs identify the editions. For *AI Memory landscape*, the author feed gives 30 November and the publication feed gives 1 December. Insights uses the earlier original publication time. The Lateral Thinking Machines publication feed returned no entries at launch. [Author feed](https://lateralthinkingmachines.medium.com/feed) · [AtoposDB publication feed](https://medium.com/feed/atoposdb) · [Lateral Thinking Machines publication feed](https://medium.com/feed/lateral-thinking-machines)

See the [publication refresh runbook](docs/insights-sync.md) for manual refresh, corrections, withdrawals and deployment checks.
