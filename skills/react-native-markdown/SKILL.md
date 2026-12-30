---
name: react-native-markdown
description: Use when writing or changing React Native, Expo or React Native Web code that renders Markdown with @phytech/react-native-markdown. Covers LLM chat answers, streaming text, tables, code blocks, RTL (Hebrew or Arabic) content, custom components such as charts inside Markdown, theming, previews, and link, image and task callbacks.
---

# @phytech/react-native-markdown

A pure-JS Markdown renderer for React Native and React Native Web. It has no native modules, so it works in Expo Go, on both architectures and on the web. It covers CommonMark and GFM, streaming, per-block RTL, built-in syntax highlighting, alerts, footnotes, math, and custom React components inside Markdown.

Full docs: `/llms.txt` on the docs site. Append `.md` to any docs URL to get Markdown.

## Install

```sh
pnpm add @phytech/react-native-markdown
```

It needs no native setup, no Babel plugin and no Metro configuration. The peer dependencies are `react` and `react-native`. On the web, use `react-native-web`.

## Basic use

```tsx
import { Markdown } from '@phytech/react-native-markdown';

<Markdown>{text}</Markdown>;
```

`children` must be a string. Don't pass JSX children.

## Props that matter most

| Prop                                                      | Notes                                                                                                                                            |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `streaming`                                               | `true` while text is still arriving. It turns on incremental parsing and repair of partial Markdown. Set it to `false` when the stream ends.     |
| `streamingCaret`                                          | `true` shows `▍` after the last text while streaming. Pass a string to use another caret.                                                        |
| `components`                                              | `{ name: defineComponent(...) }`. Custom blocks.                                                                                                 |
| `colorScheme`                                             | `'auto'` (the default), `'light'` or `'dark'`.                                                                                                   |
| `theme`                                                   | A deep-partial token override, for example `{ colors: { accent, link } }`.                                                                       |
| `styles`                                                  | Overrides for each element: `heading1`, `paragraph`, `link`, `table`, `codeBlock` and so on.                                                     |
| `renderers`                                               | Replace a node renderer: `heading`, `table`, `code`, `link`, `inlineImage`, `inlineMath` and so on. Each receives `renderDefault()`.             |
| `codeThemes`                                              | `{ light: ONE_LIGHT, dark: DRACULA }`. The exports are `GITHUB_LIGHT`, `GITHUB_DARK`, `ONE_LIGHT`, `ONE_DARK` and `DRACULA`.                     |
| `direction`                                               | `'auto'` (the default) detects the direction of each block. `'rtl'` or `'ltr'` forces one direction.                                             |
| `onLinkPress`                                             | `(url, { title, text }) => boolean \| undefined`. Return `false` to stop the default `Linking.openURL`.                                          |
| `onAnchorPress`                                           | `(anchor) => void`. Called for `#heading` links and footnote references.                                                                         |
| `onCodeCopy`                                              | `(code, language) => void`. Shows a copy button. Pass the clipboard call yourself, for example `Clipboard.setStringAsync` from `expo-clipboard`. |
| `onTaskToggle`                                            | `(taskIndex, checked) => void`. Makes checkboxes interactive. Update your source text to persist the change.                                     |
| `onImagePress`, `onLinkLongPress`, `onComponentAction`    | Other events.                                                                                                                                    |
| `selectable`, `allowFontScaling`, `maxFontSizeMultiplier` | Passed to every `Text`.                                                                                                                          |
| `gfm`, `breaks`, `math`                                   | Parser options. `math` defaults to `true`. Set it to `false` when the content uses `$` for prices.                                               |
| `highlighter`                                             | A custom `(code, lang) => CodeLine[]` function, or `false` to turn highlighting off.                                                             |
| `imageHeaders`                                            | Headers for image requests.                                                                                                                      |
| `allowedImagePrefixes`                                    | URL prefixes images may load from, such as `['https://cdn.example.com/']`. A blocked image makes no request and shows its alt text.              |
| `maxBlocks`, `truncatedFooter`                            | `Markdown` only. Render the first N top-level blocks, and show `truncatedFooter` (a "Read more" button) only when blocks were cut.               |
| `labels`                                                  | `{ copy, copied, alerts: { note, tip, important, warning, caution } }`, for localization.                                                        |

`MarkdownProvider` accepts the same props, except `children`, `style`, `testID`, `maxBlocks` and `truncatedFooter`. Use it once near the root. Options merge per key, and a prop on `Markdown` replaces the provider's value for that key. Objects such as `components` are not merged.

## Streaming chat pattern

```tsx
<MarkdownProvider components={COMPONENTS} codeThemes={CODE_THEMES} streamingCaret>
  <FlatList
    inverted
    data={messages}
    renderItem={({ item }) => (
      <MessageBubble message={item} isStreaming={item.id === streamingId} />
    )}
  />
</MarkdownProvider>

// inside MessageBubble, which is wrapped in memo:
<Markdown streaming={isStreaming}>{message.text}</Markdown>
```

- Pass the **whole text so far** as `children` on every chunk, not only the new chunk.
- Only the message that is arriving gets `streaming`. Finished blocks keep their identity and never re-render.
- Unclosed `**`, `*`, `~~` and backticks are closed temporarily. Half-typed links show their text, half-typed images are hidden, and a table appears only after its separator row.
- Component blocks show a pulsing placeholder until their fence, directive or tag closes.

## Custom components

```tsx
import { type ComponentInput, defineComponent } from '@phytech/react-native-markdown';

const chart = defineComponent<ChartProps>({
  // fence input only; throw on bad input
  parse: (input: ComponentInput) => validateChart(JSON.parse(input.content)),
  render: ({ props, theme, onAction }) => (
    <BarChart {...props} color={theme.colors.accent} onSelect={(bar) => onAction('select', bar)} />
  ),
  placeholder: ChartSkeleton, // optional
});

<Markdown components={{ chart }} onComponentAction={({ component, action, payload }) => {}}>
  {text}
</Markdown>;
```

There are three syntaxes, and they all reach the same component:

- **Fence**: a fenced block whose language is `chart`, with JSON inside. This is the best syntax for LLM output.
- **Directive**: `:::callout{tone=warning title="Heads up"}`, then a Markdown body, then `:::`. A leaf directive is `::name{…}`.
- **Tag**: `<Chart title="Sales" data='[1,2,3]' />`. The tag name is the registry key with its first letter in upper case (`barChart` → `<BarChart />`), it must start a line, and only registered names are parsed. Fences and directives match the key case-insensitively.

How props are parsed by default:

- **Fence**: `JSON.parse(content)`.
- **Directive and tag**: attributes become strings, and each one is JSON-parsed when it is valid JSON. `key={…}` braces are supported.

When `parse` throws or `render` crashes, the block falls back to a code block (for a fence) or to its Markdown body (for a directive or a tag). The message never crashes.

`input.source` is `'fence'`, `'directive'` or `'tag'`. `input.attributes` holds the strings for directives and tags, so a custom `parse` must `JSON.parse` attributes such as `data` itself. `input.content` holds the raw body. `onComponentAction` receives the name as written (`chart` from a fence, `Chart` from a tag), so compare it case-insensitively.

## Theming

```tsx
const THEME: MarkdownThemeOverride = {
  colors: { accent: '#16A34A', link: '#16A34A' },
  typography: { fontSize: 15 },
};

<Markdown theme={THEME}>{text}</Markdown>;
```

Pass an override, not a complete theme. `createTheme(override, base)` returns a complete theme for your own components. Passed as `theme`, it would fix every color and stop the content from following the color scheme.

The token groups are `colors`, `typography`, `spacing`, `radii`, `layout` and `code`. The root view is transparent, so the screen supplies the background. `theme.colors.background` is there for matching your own UI.

## RTL

Direction is detected per block from most of its words, so a Hebrew line that opens with an English name stays RTL. Link text counts only when the block has no other words. Hebrew and Arabic paragraphs align right, and English paragraphs in the same document stay left. Code and math are always LTR. Bullets, quote bars, checkboxes and table columns mirror correctly on iOS, Android and the web. You don't need `I18nManager` changes.

## Pitfalls

- **Don't create renderer functions, component definitions or a `highlighter` inside the component.** Functions are compared by reference, so a new one re-renders every block. Inline objects such as `theme` or `styles` are fine, because they are compared by value, and callbacks are fine inline, because they are read through a ref.
- **React Native has no built-in clipboard.** The copy button appears only when `onCodeCopy` is set.
- **Model output can point images anywhere.** Set `allowedImagePrefixes` on the provider to load images only from hosts you trust.
- **Raw HTML is never rendered as HTML.** Tags are stripped and the text is shown, except `<br>`.
- **Links with an unsafe protocol, such as `javascript:`, are neutralized.** The allowed protocols are `http`, `https`, `mailto`, `tel` and `sms`, plus relative URLs.
- **`$` can parse as math.** Prices such as `$5 and $10` stay text, but `$x$`-style spans become math. Set `math={false}` for financial content that doesn't need math.
- **Tags are recognized only for registered components.** An unregistered `<Foo />` is treated as HTML, so the tag is stripped and it renders nothing.
- **For full LaTeX typesetting, override `renderers.math` and `renderers.inlineMath`.** The default renderers convert LaTeX to Unicode.
- **Renderers are plain functions, not components.** Put hooks in a component that the renderer returns.

## Core API (no React)

`parseMarkdown(source, options)`, `createIncrementalParser(options).parse(fullText)`, `repairMarkdown`, `highlightCode`, `getSupportedLanguages`, `convertLatex`, `detectDirection`, `toSlug`, `isSafeUrl`, `parseAttributes`, `getBlockPlainText` and `getInlinePlainText` are all exported from the package root.
