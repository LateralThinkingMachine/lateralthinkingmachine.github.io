# External-service icons

The site uses text for GitHub and Medium. X, note and Zenn use monochrome
icons in the header and icons with visible names in the footer. SVG geometry
is embedded in `scripts/external-links.mjs` so the static links do not depend
on JavaScript or external asset servers.

- **X:** [Simple Icons](https://github.com/simple-icons/simple-icons/blob/develop/icons/x.svg), [CC0](https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md).
- **Zenn:** [official zenn-vscode-extension SVG](https://github.com/zenn-dev/zenn-vscode-extension/blob/main/public/assets/svg/zenn-icon.svg), MIT, copyright 2022 zenn.dev. The full notice is in `ZENN-ICON-LICENSE.txt`. Only the fill changes to `currentColor`; the paths are unchanged. The [official media kit](https://zenn.dev/mediakit) permits grayscale use where appropriate. The 18px mark has at least 9px clearspace within its 44px header target.
- **note:** `note Visual Identity/app/icon.svg` from the [official asset archive](https://www.help-note.com/hc/ja/article_attachments/17204878543513), linked by the [official logo guidance](https://www.help-note.com/hc/ja/articles/360000235582). The rounded-square tile, letter, and monochrome colors are preserved. It renders at 32px so the inner letter remains legible.

note and Zenn profile URLs are intentionally unconfigured until supplied or
verified. The build omits a service with a null URL rather than publishing a
dead link, a platform-homepage substitute, or a guessed profile.
