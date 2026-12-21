# @phytech/react-native-markdown

[![npm](https://img.shields.io/npm/v/@phytech/react-native-markdown)](https://www.npmjs.com/package/@phytech/react-native-markdown)
[![CI](https://github.com/PhytechGit/react-native-markdown/actions/workflows/ci.yml/badge.svg)](https://github.com/PhytechGit/react-native-markdown/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/@phytech/react-native-markdown)](LICENSE)

A fast, good-looking Markdown renderer for **React Native** and **React Native Web**, written in pure JS with no native modules. It works in Expo Go, on the old and new architectures, and on the web.

- **CommonMark and GFM**: tables, task lists, strikethrough, autolinks, footnotes and alerts.
- **Math**: inline `$…$` and block `$$…$$` LaTeX, converted to Unicode with no dependencies.
- **Syntax highlighting**: a built-in tokenizer for 18 language families, with five code themes.
- **Right-to-left text**: each block detects its own direction, so Hebrew, Arabic and mixed text render correctly.
- **Custom components**: render a chart, card or any React component from inside Markdown.
- **Built for AI chat**: incremental parsing and repair of partial Markdown, finished blocks are memoized, and component blocks show a placeholder while they stream.
- **Theming**: subtle light and dark defaults, theme tokens, per-element styles and full renderer overrides.

## Install

```sh
pnpm add @phytech/react-native-markdown
```

## Usage

```tsx
import { Markdown } from '@phytech/react-native-markdown';

export const Answer = ({ text }: { text: string }) => (
  <Markdown
    onLinkPress={(url) => {
      console.log(url);
      return false;
    }}
  >
    {text}
  </Markdown>
);
```

To keep the default behavior (`Linking.openURL`), return nothing from `onLinkPress`. Return `false` to handle the link yourself.

## Props

| Prop                    | Type                                  | Description                                                                                 |
| ----------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------- |
| `children`              | `string`                              | The Markdown source.                                                                        |
| `style`                 | `StyleProp<ViewStyle>`                | Style for the root view, applied after `styles.root`.                                       |
| `testID`                | `string`                              | Test ID for the root view.                                                                  |
| `colorScheme`           | `'auto' \| 'light' \| 'dark'`         | Which built-in theme to use. Defaults to `'auto'`.                                          |
| `theme`                 | `MarkdownThemeOverride`               | Deep-partial override of colors, typography, spacing, radii and layout.                     |
| `styles`                | `MarkdownStyleOverrides`              | Style override per element (`heading1`, `table`, `codeBlock`, …).                           |
| `renderers`             | `MarkdownRenderers`                   | Replace the renderer for any block type, or for `link`, `inlineImage` and `inlineMath`.     |
| `components`            | `Record<string, MarkdownComponent>`   | Custom components, created with `defineComponent`.                                          |
| `direction`             | `'auto' \| 'ltr' \| 'rtl'`            | Text direction. `'auto'` (the default) detects it per block.                                |
| `selectable`            | `boolean`                             | Makes the text selectable.                                                                  |
| `allowFontScaling`      | `boolean`                             | Follows the system font size. Defaults to `true`.                                           |
| `maxFontSizeMultiplier` | `number`                              | Caps how far the system font size can scale the text.                                       |
| `gfm`                   | `boolean`                             | GitHub Flavored Markdown. Defaults to `true`.                                               |
| `breaks`                | `boolean`                             | Turns single line breaks into line breaks. Defaults to `false`.                             |
| `math`                  | `boolean`                             | Parses `$…$`, `\(…\)`, `$$…$$` and `\[…\]` as math. Defaults to `true`.                     |
| `streaming`             | `boolean`                             | Incremental parsing for text that is still arriving. See below.                             |
| `streamingCaret`        | `boolean \| string`                   | Shows a caret after the last text while streaming. `true` uses `▍`.                         |
| `highlighter`           | `CodeHighlighter \| false`            | Replaces the built-in highlighter, or turns highlighting off.                               |
| `codeThemes`            | `{ light?, dark? }`                   | Code theme per color scheme.                                                                |
| `onLinkPress`           | `(url, info) => boolean \| undefined` | Called when a link is pressed. Return `false` to cancel opening it.                         |
| `onLinkLongPress`       | `(url, info) => void`                 | Called when a link is long-pressed.                                                         |
| `onImagePress`          | `(url, alt) => void`                  | Called when an image is pressed.                                                            |
| `onTaskToggle`          | `(taskIndex, checked) => void`        | Makes task list checkboxes interactive.                                                     |
| `onCodeCopy`            | `(code, language) => void`            | Shows a copy button on code blocks. Pass your clipboard call here.                          |
| `onComponentAction`     | `(event) => void`                     | Receives actions that custom components send.                                               |
| `onAnchorPress`         | `(anchor) => void`                    | Called for in-document links such as `#setup` and footnote references.                      |
| `imageHeaders`          | `Record<string, string>`              | Headers for image requests, for example auth.                                               |
| `allowedImagePrefixes`  | `readonly string[]`                   | URL prefixes images may load from. A blocked image makes no request and shows its alt text. |
| `maxBlocks`             | `number`                              | Renders only the first top-level blocks, for previews.                                      |
| `truncatedFooter`       | `ReactNode`                           | Shown after the last block when `maxBlocks` cut the content.                                |
| `labels`                | `{ copy, copied, alerts }`            | Text for the copy button and alert titles, so you can localize them.                        |

`MarkdownProvider` accepts the same props except `children`, `style`, `testID`, `maxBlocks` and `truncatedFooter`. Use it to share one configuration across the whole app.

## Previews

```tsx
<Markdown maxBlocks={3} truncatedFooter={<ReadMore onPress={open} />}>
  {longAnswer}
</Markdown>;
```

`maxBlocks` keeps the first top-level blocks, and `truncatedFooter` appears only when something was cut.

## Custom components

```tsx
import { defineComponent, Markdown } from '@phytech/react-native-markdown';

const chart = defineComponent<{ title: string; data: number[] }>({
  render: ({ props, theme }) => <MyChart {...props} color={theme.colors.accent} />,
});

<Markdown components={{ chart }}>{source}</Markdown>;
```

A registered component can be called with any of three syntaxes:

````md
```chart
{ "title": "Sales", "data": [1, 2, 3] }
```

:::chart{title="Sales" data="[1,2,3]"}
Optional **markdown** children
:::

<Chart title="Sales" data='[1,2,3]' />
````

How props and errors are handled:

- **Default parsing**: by default, fenced content is parsed as JSON, and attribute values are JSON-parsed when they are valid JSON.
- **Custom parsing**: pass `parse` to validate the input or map it to typed props.
- **Errors**: a component whose props fail to parse, or that throws while rendering, falls back to its source: a fence becomes a code block, and a directive or a tag renders its Markdown body.
- **Streaming**: a block that has not been closed yet renders a placeholder.

## Streaming (AI chat)

```tsx
<Markdown streaming={isGenerating}>{partialText}</Markdown>;
```

While `streaming` is `true`:

- **Incremental parsing**: blocks that are finished are settled. Only the last block is parsed again on each chunk, and settled blocks keep their identity, so they are never re-rendered.
- **Repair of partial Markdown**: unclosed `**`, `*`, `~~` and inline code are closed temporarily. Half-typed links show their text, half-typed images are hidden, and a table appears only once its separator row is complete.
- **Custom components**: they show a pulsing placeholder until their block closes.
- **Caret**: pass `streamingCaret` to show `▍` (or any string) after the last text.

When `streaming` becomes `false`, the document gets one full parse.

Parsing cost per chunk, with 16-character chunks, measured with `pnpm bench` on an Apple Silicon laptop:

| Document size  | Incremental | Full re-parse |
| -------------- | ----------- | ------------- |
| 2k characters  | ~0.02 ms    | ~0.12 ms      |
| 8k characters  | ~0.02 ms    | ~0.38 ms      |
| 32k characters | ~0.03 ms    | ~1.5 ms       |

## Alerts, footnotes and math

```md
> [!WARNING]
> Pressure is dropping in valve 3.

Stress is measured from trunk changes[^1].

[^1]: Dendrometers measure micro-variations in the trunk.

Inline $E = mc^2$, or a block:

$$
\sum_{i=1}^{n} x_i^2
$$
```

- **Alerts**: `NOTE`, `TIP`, `IMPORTANT`, `WARNING` and `CAUTION`, each with its own color. Rename them with `labels.alerts`.
- **Footnotes**: references become superscript numbers, and the notes are listed at the end in reference order.
- **Math**: LaTeX is converted to Unicode text, covering Greek letters, operators, fractions, roots, sub- and superscripts and `\mathbb`. For full typesetting, pass a `renderers.math` and `renderers.inlineMath` that use a MathJax or KaTeX view.
- **Anchors**: links such as `[setup](#setup)` and footnote references call `onAnchorPress`. On the web they also scroll to the heading.

## Syntax highlighting

Code blocks are highlighted by a small tokenizer that ships with the library and has no dependencies. It covers these languages:

- JavaScript and TypeScript, including JSX and TSX.
- Java, Kotlin, Swift, Go, Rust, C, C++, Objective-C and C#.
- Python, Bash and SQL.
- JSON, YAML, HTML/XML, CSS, diff and Markdown.

The library ships five code themes, and each color scheme can use its own:

```tsx
import { DRACULA, Markdown, ONE_LIGHT } from '@phytech/react-native-markdown';

<Markdown codeThemes={{ light: ONE_LIGHT, dark: DRACULA }}>{source}</Markdown>;
```

The themes are `GITHUB_LIGHT`, `GITHUB_DARK`, `ONE_LIGHT`, `ONE_DARK` and `DRACULA`, also available as `CODE_THEMES`. To use another highlighter, such as Prism or Shiki, pass a `highlighter` function that returns `CodeLine[]`.

## Theming

`theme` is a deep-partial override of the tokens, applied to the light or dark theme that is active. `styles` overrides single elements:

```tsx
<Markdown
  theme={{ colors: { accent: '#16A34A', link: '#16A34A' }, typography: { fontSize: 15 } }}
  styles={{ heading1: { letterSpacing: -0.5 } }}
>
  {source}
</Markdown>;
```

`createTheme(override, base)` returns a complete theme, for use in your own components.

## Repository layout

| Path                             | What it is                                          |
| -------------------------------- | --------------------------------------------------- |
| `packages/react-native-markdown` | The published library.                              |
| `example`                        | Expo playground for iOS, Android and the web.       |
| `docs`                           | Documentation site (Next.js and Fumadocs).          |
| `skills/react-native-markdown`   | Agent skill for coding agents that use the library. |

## Development

```sh
pnpm install
pnpm test          # unit and render tests
pnpm check         # Biome lint and format
pnpm typecheck
pnpm build
pnpm example:web   # Expo playground at http://localhost:4500; `pnpm example` for iOS and Android
pnpm docs          # documentation site at http://localhost:4600
pnpm bench         # streaming parser benchmark
```

The repo needs Node 24 (see `.nvmrc`) and pnpm, which Corepack provides.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the code layout and pull request checklist, and [AGENTS.md](AGENTS.md) for coding agents.

## License

MIT
