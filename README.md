# react-native-markdown

Pure-JS Markdown for React Native and React Native Web, built for AI chat. See the [package README](packages/react-native-markdown/README.md) or the documentation site in [`docs/`](docs).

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

See [CONTRIBUTING.md](CONTRIBUTING.md) for the code layout and pull request checklist, and [AGENTS.md](AGENTS.md) for coding agents.
