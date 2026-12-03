# bench

Private workspace package that compares `@phytech/react-native-markdown` with other React Native
Markdown renderers. It lives outside `packages/` so the competitors' dependencies never reach the
library's `package.json`. It is not published and has no `test` script, so `pnpm -r test` skips it.

The latest numbers are in [`results.md`](./results.md), which every run overwrites.

## Run

```bash
pnpm install
pnpm --filter bench start                 # builds the library, then runs the full benchmark (~2 min on an M4 Pro)
BENCH_QUICK=1 pnpm --filter bench start   # low iteration counts, skips the 32k streaming render
```

The script prints Markdown tables and writes them to `bench/results.md`. Close other heavy apps
first; the numbers move by 10–20% between runs on a busy machine.

## Libraries

| Library                          | Parser                                                 | Measured as                                                        |
| :------------------------------- | :----------------------------------------------------- | :----------------------------------------------------------------- |
| `@phytech/react-native-markdown` | `marked` lexer + own AST, incremental streaming parser | the built `lib/` output, as users install it                       |
| `react-native-markdown-display`  | `markdown-it` 10                                       | default props                                                      |
| `react-native-marked`            | `marked`                                               | `<Markdown>` with `flatListProps={{ initialNumToRender: 100000 }}` |
| `react-native-markdown-renderer` | `markdown-it` 14                                       | default props                                                      |

`react-native-enriched-markdown` is not included. It parses Markdown in C++ and renders through a
native Fabric view on iOS and Android, so there is no JavaScript render path to run under Jest and
Node. Comparing it fairly needs an on-device benchmark (or its separate web build, which is a
different renderer).

## Documents

`src/documents.ts` builds deterministic "AI answer" documents of about 2k, 8k and 32k characters:
headings, paragraphs with bold/italic/inline code/links, nested bullet lists, numbered lists, a
blockquote, a GFM table with alignments, and TypeScript, Bash and Python code fences. Larger
documents repeat the same six section templates with different heading numbers.

## What is measured

All timings use `performance.now()` around a synchronous call. Each case runs warmup iterations
first and reports the median.

1. **Parse a complete document.** Each library's own text-to-tree step, median of 30 runs after 10
   warmups:
   - ours: `parseMarkdown` (lexing plus building our AST);
   - `react-native-markdown-display` and `react-native-markdown-renderer`: their exported `parser()`
     pipeline (markdown-it tokens, cleanup, grouping, `tokensToAST`) with a renderer that returns the
     AST, using one markdown-it instance configured like their default (`typographer: true`);
   - `react-native-marked`: `MarkedLexer` only. It has no intermediate AST; its `Parser` turns tokens
     straight into React elements, which is counted in the render tables instead;
   - raw `marked.lexer` and raw markdown-it 14 `.parse` are shown as a floor.
2. **Streaming parse.** The document grows by 20 characters and the whole text so far is parsed after
   every chunk, which is what a component receiving streamed text has to do. Ours runs both as a full
   re-parse and through `createIncrementalParser`, which only re-lexes the tail after the last settled
   block. Competitors have no streaming mode, so they fully re-parse every chunk. Reported: median
   total over 10/5/3 passes (2k/8k/32k) after one warmup pass, and mean and p95 of every chunk time.
3. **Initial render.** A fresh `test-renderer` root mounts the complete document inside `act()`; median
   of 10 mounts after 3 warmups. Ours is shown with the default syntax highlighter and with
   `highlighter={false}`, because the other libraries do not highlight code.
4. **Streaming render.** One root re-renders the element with the growing text after every 20-char
   chunk, each update flushed synchronously with `act()`. Ours runs with `streaming` (incremental
   parser plus memoised settled blocks), with `streaming` and no highlighter, and without `streaming`
   (full re-parse each chunk; unchanged blocks still skip re-rendering because `BlockRenderer` is
   memoised on each block's raw source and key). Before each document size, every renderer streams
   the 2k document once as warmup. Reported: median total over 3/2/1 passes, per-chunk
   mean and p95, and the number of components that rendered.

Before measuring, test `0` checks that every renderer actually shows text from the start, the table,
the code block and the end of the 2k document, so no library wins by rendering less.

### Counting component renders

`src/renderCounter.ts` walks the committed fiber tree after each update the same way React DevTools
highlights updates: a function, class, `forwardRef` or `memo` component counts when it mounted or
React marked it as having performed work, and subtrees React bailed out of are skipped. The count
includes the React Native host-component wrappers that the Jest preset provides (`View`, `Text`,
…), so it is a measure of how much of the tree re-renders, not a count of native views.

## Caveats

- Everything runs in Jest with React's **development** build and `test-renderer`, not on a device.
  No layout, no native views, no Hermes. Absolute render times are higher than in a release build;
  the relative order and how cost grows with document size are what this benchmark shows.
- All code, including each library and React Native's own JS, goes through the same Babel transform
  (`@react-native/babel-preset`), so no library gets a different compilation path.
- `react-native-marked` renders inside a `FlatList`. In a real app that virtualises long documents
  and mounts only what is on screen, which this benchmark disables so all libraries render the same
  content. On a device its initial mount of a long document would be cheaper than shown here.
- The syntax highlighter is on by default in ours and absent in the others, which makes ours do more
  work per code block. The `highlighter off` rows are the like-for-like comparison.
- `react-native-markdown-display` creates a new markdown-it instance and a new style sheet on every
  render with its default props. That cost is real for users of the default component and is
  included in its render numbers.
- The React Native Jest preset mocks `performance.now` with `jest.fn(Date.now)`, which records
  every call React makes and ran the full benchmark out of memory. `jest.setup.js` puts the real
  clock back; nothing else in the preset is changed.
- Timings include garbage collection pauses as they happen; p95 is the column most affected.
