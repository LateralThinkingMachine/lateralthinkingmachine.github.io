# External-service icons

The header uses text for GitHub and Medium and monochrome icons for X, note
and Zenn. Every footer service link pairs its mark with a visible name.
The marks are rendered by `scripts/external-links.mjs` from local vectors so the static links
do not depend on JavaScript or external asset servers. Decorative marks are
hidden from assistive technology; every link has an accessible name.

- **GitHub:** [official Primer Octicons mark-github-16.svg](https://github.com/primer/octicons/blob/main/icons/mark-github-16.svg), [MIT](https://github.com/primer/octicons/blob/main/LICENSE), copyright 2026 GitHub Inc. The path is unchanged, rendered at 18px with `currentColor`. The license notice is reproduced below.
- **Medium:** a plain bold serif letter **M**, as requested, followed by the visible name **Medium**. This is typographic text in `assets/medium-mark.svg`, referenced as a decorative SVG symbol so the glyph is excluded from link text. It uses the system Georgia/serif font stack and inherits the link color.
- **X:** [Simple Icons](https://github.com/simple-icons/simple-icons/blob/develop/icons/x.svg), [CC0](https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md).
- **Zenn:** [official zenn-vscode-extension SVG](https://github.com/zenn-dev/zenn-vscode-extension/blob/main/public/assets/svg/zenn-icon.svg), MIT, copyright 2022 zenn.dev. The full notice is in `ZENN-ICON-LICENSE.txt`. Only the fill changes to `currentColor`; the paths are unchanged. The [official media kit](https://zenn.dev/mediakit) permits grayscale use where appropriate. The 18px mark has at least 9px clearspace within its 44px header target.
- **note:** `note Visual Identity/app/icon.svg` from the [official asset archive](https://www.help-note.com/hc/ja/article_attachments/17204878543513), linked by the [official logo guidance](https://www.help-note.com/hc/ja/articles/360000235582). The rounded-square tile, letter, and monochrome colors are preserved. It renders at 32px so the inner letter remains legible.

The note and Zenn icons link to the user-supplied profiles
`https://note.com/atoposdb` and `https://zenn.dev/atopos`.

## GitHub Octicons license

```text
MIT License

Copyright (c) 2026 GitHub Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
