# AGENTS.md

Instructions for coding agents that work on this repository. For how to **use** the library in an app, see `skills/react-native-markdown/SKILL.md`.

## What this is

`@phytech/react-native-markdown` is a pure-JS Markdown renderer for React Native and React Native Web. It has no native modules. It parses with the `marked` lexer into a typed AST, and renders with plain `View` and `Text`. Its main features are streaming, per-block RTL, custom components, syntax highlighting, alerts, footnotes and math.

## Layout

```
packages/react-native-markdown/   the published library
  src/core/                       parser, AST, streaming, highlighting, math; no React imports
  src/renderer/                   React Native components, hooks, theme, styles
  bench/                          streaming benchmark (pnpm bench)
example/                          Expo playground (port 4500); `~/` alias → example/src
docs/                             Fumadocs + Next.js docs site (port 4600); live demos via react-native-web
skills/react-native-markdown/     agent skill for library users (served at /skill.md)
```

Inside each area, code is split by kind:

- **Types** go in `typescript/*.types.ts`.
- **Constants and magic values** go in `constants/*.constants.ts`.
- **Pure logic** goes in `utils/*.utils.ts`, with tests in the nearest `__tests__/`.
- **Components** live in a subfolder for each feature, for example `renderer/blocks/table/Table.tsx`.

## Commands

Use **pnpm** (the version is pinned in `packageManager`) and **Node 24** (see `.nvmrc`). Don't use npm or yarn.

```sh
pnpm install
pnpm check          # Biome lint + format check (pnpm check:fix to apply)
pnpm typecheck      # tsc in every workspace
pnpm test           # Jest for the library, node:test for docs utils
pnpm build          # bob build + tsc-alias → packages/react-native-markdown/lib
pnpm bench          # streaming parser benchmark
pnpm example:web    # playground on http://localhost:4500
pnpm docs           # builds the library, then runs the docs on http://localhost:4600
```

Before you report work as done, run `pnpm check`, `pnpm typecheck` and `pnpm test`. All three must pass with no errors.

## Code rules

- **Biome, not ESLint or Prettier.** Formatting uses single quotes, trailing commas, semicolons and a width of 100.
- **Imports**: use the `@/` alias (it maps to `src/`), never relative `../` paths. Put **one blank line between package imports and internal imports**. Biome's `organizeImports` enforces the order.
- **No inline styles.** Every element gets a named `StyleSheet.create` entry. A truly dynamic value goes in an array: `style={[styles.bar, { height }]}`. Library styles come from `buildStyles(theme)`, so add new keys to `MarkdownStyles` and to `buildStyles`.
- **No `any`** and no non-null assertions (`!`). Use `import type` for types.
- **Comments**: default to none. Write one only for a non-obvious _why_.
- **Every new util ships with unit tests.** Renderer behavior is tested with `@testing-library/react-native` (`render` and `fireEvent` are async in v14).
- **RTL**: never use `start` or `end` props for mirroring, because React Native Web resolves them by app direction. Use `gap`, separate views and `LAYOUT_DIRECTION_STYLES` / `TEXT_DIRECTION_STYLES`. The `direction` style needs `.web.ts` variants.
- **Avoid require cycles**: blocks get `Blocks` and `Inline` through `useNodeRenderers()`, not through direct imports.
- **Streaming invariants**: the incremental parser must produce the same document as `parseMarkdown` for any chunking. `incrementalParser.test.ts` checks this, so extend it when you touch parsing.
- **The core stays React-free and dependency-light.** Don't add runtime dependencies without discussing it first.

## Docs site

- **Content** lives in `docs/content/docs/**.mdx`. Sidebar order is set in each folder's `meta.json`.
- **Live examples**: a fenced block with the language `md` and the meta word `preview` renders a live preview with a Markdown tab. Add `rtl`, `streaming`, `dark` or `light` to the meta to set the preview mode. Use a 4-backtick outer fence when the example contains fences.
- **Install commands** use ` ```npm ` fences, which render as tabs with pnpm first.
- The docs import the built library (`lib/`), so run `pnpm build` after library changes.

## Git

- **Never commit, push or open a pull request unless the user asks for it in that message.**
- Don't commit `lib/`, `.next/`, `.source/` or `node_modules/`.
- **No traces of AI tools, anywhere.** A commit belongs to the person who makes it. Never add `Co-Authored-By` trailers, "Generated with" lines, tool names or emoji signatures to commit messages, pull request descriptions, code comments or files. Don't commit tool folders or files such as `.claude/`, `.cursor/`, `CLAUDE.md` or local settings.
- Write commit messages in the Conventional Commits format, for example `feat(renderer): add maxBlocks`. Keep each commit to one logical change.
