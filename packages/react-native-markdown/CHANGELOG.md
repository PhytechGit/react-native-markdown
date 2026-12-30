# Changelog

All notable changes to this package are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/).

## [0.1.6] - 2026-12-30

### Changed

- Strikethrough now needs double tildes, `~~like this~~`. A single `~` stays as text, so two number ranges in one line, such as `7.9~11.6` and `1.2~3.4`, no longer lose their tildes and get crossed out.

### Fixed

- A link whose label has a lone backtick, such as a plot named ``ג`ם 641``, now renders as a link instead of showing its raw Markdown and URL. A backtick between two Hebrew or Arabic letters is always text, so bold around such a name works too. While streaming, a backtick inside a word no longer opens inline code.

## [0.1.5] - 2026-12-30

### Fixed

- With `direction="auto"`, a Hebrew or Arabic line that lists many English links, such as a bullet with ten block names, was laid out left to right, next to right-to-left bullets in the same list. Link text no longer counts towards a block's direction, unless the block has no other words.

## [0.1.4] - 2026-12-22

### Fixed

- In a right-to-left table, cells with numbers or Latin text, such as `A8` or `52.4 / 39.7`, started on the left while the Hebrew header started on the right. Every unaligned cell now starts on the table's side, and each cell's text takes its own direction, so numbers keep their written order. Table cells now carry a `direction` in the AST.

## [0.1.3] - 2026-12-22

### Changed

- With `direction="auto"`, a block's direction now comes from most of its words, not from its first letter. A Hebrew or Arabic line that opens with an English name, a link or an English table header now stays right-to-left. A block is right-to-left when more than 60% of its words are, left-to-right when fewer than 40% are, and its first word decides in between. A table decides from its header row. `detectDirection` follows the same rule.

### Fixed

- While streaming, a paragraph no longer splits in two when its next line briefly looks like the start of a directive (`:::`). A block now settles only once a blank line follows it.

## [0.1.2] - 2026-12-21

### Security

- Streaming repair and LaTeX conversion now run in linear time. Before, a long crafted line, such as many `[` or `](` in a row, or a long run of spaces, could block the JS thread for seconds.

## [0.1.1] - 2026-12-21

### Fixed

- The package README is now the full repository README, so its links to the contributing guide work on npm.

## [0.1.0] - 2026-12-21

### Added

- Markdown renderer for React Native and React Native Web, written in pure JS with no native modules. It covers CommonMark and GFM: headings, lists, task lists, tables, code, images, links, blockquotes and strikethrough.
- Per-block right-to-left detection, with layouts that mirror correctly on native and on the web.
- Custom components through `defineComponent`, with fenced, `:::directive` and `<Tag />` syntaxes, an error boundary and a streaming placeholder.
- Streaming mode with incremental parsing, repair of partial Markdown, and an optional caret.
- Built-in syntax highlighting for 18 language families, and five code themes.
- GitHub alerts, footnotes, LaTeX math converted to Unicode, and in-document anchors.
- Light and dark themes, `createTheme`, per-element style overrides, renderer overrides and `MarkdownProvider`.
- Previews with `maxBlocks` and `truncatedFooter`.
- `allowedImagePrefixes`, which loads images only from trusted URL prefixes.
