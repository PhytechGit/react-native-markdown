# Contributing

Thanks for helping improve `@phytech/react-native-markdown`.

## Setup

```sh
corepack enable    # provides the pnpm version pinned in package.json
pnpm install
pnpm example:web   # Expo playground at http://localhost:4500
pnpm docs          # documentation site at http://localhost:4600
```

To run the playground on iOS or Android, use `pnpm example`.

## Documentation

- Docs pages live in `docs/content/docs` as MDX.
- A fenced block written as ` ```md preview ` renders a live preview with the real library, next to its source. Add `rtl`, `streaming`, `dark` or `light` after `preview` to change how it renders.
- Install commands go in ` ```npm ` blocks. They turn into pnpm, npm, yarn and bun tabs.
- Every user-facing change needs a docs update in the same pull request.

## Before opening a pull request

```sh
pnpm check:fix   # Biome lint and format
pnpm typecheck
pnpm test
pnpm build
```

CI runs `pnpm check`, `pnpm build`, `pnpm typecheck`, `pnpm test` and the docs build.

## Code layout

- `src/core`: the parser, the AST, streaming repair, highlighting and math. It has no React Native imports.
- `src/renderer`: React Native components, hooks, theme and styles.
- Types live in `typescript/*.types.ts`, and constants live in `constants/*.constants.ts`.
- Pure logic lives in utils, and every util has tests in the nearest `__tests__` folder.
- Imports use the `@/` alias, with a blank line between package imports and internal imports. Biome enforces this order.
- Styles are created with `StyleSheet.create`, never inline.

## Performance

Changes to the parser or the streaming path should keep `pnpm bench` at least as fast as before.

## Commits and releases

- Keep each pull request focused on one change, and each commit to one logical step.
- Use [Conventional Commits](https://www.conventionalcommits.org/): `feat(core): …`, `fix(renderer): …`, `docs: …`, `chore: …`.
- Commits are authored by the person who makes them. Don't add `Co-Authored-By` trailers, "Generated with" lines or signatures from AI tools to commits, pull requests, code or comments, and don't commit AI tool folders such as `.claude/` or `.cursor/`.
- Add an entry under `Unreleased` in `packages/react-native-markdown/CHANGELOG.md` for every user-facing change.
- To release, bump `version` in `packages/react-native-markdown/package.json`, date the changelog section, merge to `main`, then push a matching tag such as `v0.1.0`. The Release workflow checks, tests and publishes to npm through trusted publishing (no token), then creates the GitHub release.
