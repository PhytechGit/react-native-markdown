import type {
  AgentFile,
  BenchmarkRow,
  PackageManager,
  SpecimenContent,
  SpecRow,
  SyntaxVariant,
  TerminalLine,
  TokenClassMap,
} from '@/typescript/home.types';

export const INSTALL_COMMANDS: Record<PackageManager, string> = {
  pnpm: 'pnpm add @phytech/react-native-markdown',
  npm: 'npm install @phytech/react-native-markdown',
  yarn: 'yarn add @phytech/react-native-markdown',
  bun: 'bun add @phytech/react-native-markdown',
};

export const PACKAGE_MANAGER_ORDER: readonly PackageManager[] = ['pnpm', 'npm', 'yarn', 'bun'];

export const HERO_META = {
  version: 'v0.1.0',
  tagline: 'Open source, MIT licensed',
} as const;

export const HERO_SPECS: readonly SpecRow[] = [
  { label: 'Native modules', value: '0' },
  { label: 'Runtime deps', value: '1 (marked)' },
  { label: 'Platforms', value: 'iOS · Android · Web' },
  { label: 'Expo Go', value: 'Supported' },
  { label: 'Architecture', value: 'New + old' },
];

export const HERO_SOURCE = `## Irrigation plan

Two plots are **below target** this week.

| Plot | Moisture | Action |
|:--|:-:|:--|
| North | 18% | Irrigate |
| East | 24% | Monitor |

\`\`\`chart
{
  "title": "Soil moisture",
  "unit": "%",
  "data": [
    { "label": "North", "value": 18 },
    { "label": "East", "value": 24 },
    { "label": "South", "value": 31 }
  ]
}
\`\`\`

> [!TIP]
> Water **North** for 40 min after 22:00.
`;

export const STAGE_LABELS = {
  input: 'Input',
  inputFile: 'answer.md',
  output: 'Output',
  outputComponent: '<Markdown streaming>',
  telemetry: 'Telemetry',
  telemetryLive: 'Live',
  streaming: 'Streaming',
  complete: 'Complete',
};

export const TELEMETRY_LABELS = {
  incremental: 'Parse / chunk',
  full: 'Full re-parse',
  reused: 'Blocks reused',
  characters: 'Characters',
  chunks: 'Chunks',
  note: 'Measured in your browser, right now, with the library’s own incremental parser.',
};

export const SPECIMENS: readonly SpecimenContent[] = [
  {
    id: 'emphasis',
    title: 'Text',
    description: 'Headings, emphasis, links and inline code, in nested React Native Text.',
    source: `### The *quick* answer

Water **North** tonight, see [the report](https://example.com) or run \`irrigate --plot north\`. ~~South~~ can wait.`,
  },
  {
    id: 'lists',
    title: 'Lists',
    description: 'Ordered, nested and task lists. Checkboxes report their index when tapped.',
    source: `1. Check valve pressure
2. Confirm the schedule
   - Night window
   - Weekend window
- [x] Sensors online
- [ ] Notify the field team`,
  },
  {
    id: 'tables',
    title: 'Tables',
    description: 'Columns sized to their content, aligned, striped and scrollable.',
    source: `| Plot | Moisture | Status |
|:--|:-:|--:|
| North | 18% | **Irrigate** |
| East | 24% | Monitor |
| South | 31% | \`ok\` |`,
  },
  {
    id: 'code',
    title: 'Code',
    description: 'Eighteen languages highlighted with no dependencies, plus a copy button.',
    source: `\`\`\`ts
for await (const chunk of stream) {
  setAnswer((text) => text + chunk);
}
\`\`\``,
  },
  {
    id: 'extras',
    title: 'Alerts & math',
    description: 'GitHub alerts, footnotes and LaTeX turned into Unicode.',
    source: `> [!WARNING]
> Pressure is dropping in valve 3.

$$
\\sigma = \\sqrt{\\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\mu)^2}
$$`,
  },
  {
    id: 'rtl',
    title: 'Right-to-left',
    description: 'Every block finds its own direction. Hebrew, Arabic and English share a message.',
    source: `### תוכנית השקיה

- להשקות את **צפון** הלילה
- לבדוק את הלחץ ב-valve 3

مرحبا، **النص العربي** مدعوم أيضاً.`,
  },
];

export const SYNTAX_VARIANTS: readonly SyntaxVariant[] = [
  {
    id: 'fence',
    label: 'fence',
    hint: 'Models already write code blocks and JSON.',
    source: `\`\`\`chart
{
  "title": "Yield (t/ha)",
  "data": [
    { "label": "2024", "value": 4.1 },
    { "label": "2025", "value": 4.8 },
    { "label": "2026", "value": 5.6 }
  ]
}
\`\`\``,
  },
  {
    id: 'directive',
    label: 'directive',
    hint: 'Wraps regular Markdown as children.',
    source: `:::callout{tone=success title="Recommendation"}
Irrigate **North** for 40 minutes tonight.
:::`,
  },
  {
    id: 'tag',
    label: 'tag',
    hint: 'JSX-like, limited to the names you register.',
    source: `<Chart title="Yield (t/ha)" data='[{"label":"2024","value":4.1},{"label":"2025","value":4.8},{"label":"2026","value":5.6}]' />`,
  },
];

export const DEFINE_COMPONENT_SNIPPET = `const chart = defineComponent<ChartProps>({
  render: ({ props, theme, onAction }) => (
    <BarChart {...props} color={theme.colors.accent} />
  ),
});

<Markdown components={{ chart }}>{answer}</Markdown>`;

export const BENCHMARK_ROWS: readonly BenchmarkRow[] = [
  { size: '2k', incrementalMs: 0.022, fullMs: 0.121 },
  { size: '8k', incrementalMs: 0.017, fullMs: 0.384 },
  { size: '32k', incrementalMs: 0.03, fullMs: 1.466 },
];

export const AGENT_FILES: readonly AgentFile[] = [
  { path: '/llms.txt', description: 'index of every page', href: '/llms.txt' },
  { path: '/llms-full.txt', description: 'all docs in one file', href: '/llms-full.txt' },
  {
    path: '/docs/*.md',
    description: 'any page as Markdown',
    href: '/docs/getting-started/quick-start.md',
  },
  { path: '/skill.md', description: 'skill for coding agents', href: '/skill.md' },
  { path: 'AGENTS.md', description: 'rules for contributors', href: '/docs/ai/ai-ready-docs' },
];

export const AGENT_TERMINAL_LINES: readonly TerminalLine[] = [
  { id: 'line-1', text: '# React Native Markdown' },
  { id: 'line-2', text: '' },
  { id: 'line-3', text: '> A fast, beautiful, pure-JS Markdown renderer' },
  { id: 'line-4', text: '> for React Native and the web.' },
  { id: 'line-5', text: '' },
  { id: 'line-6', text: '- [Quick start](/docs/getting-started/quick-start.md)' },
  { id: 'line-7', text: '- [Streaming](/docs/guides/streaming.md)' },
  { id: 'line-8', text: '- [Custom components](/docs/guides/custom-components.md)' },
  { id: 'line-9', text: '- [Markdown props](/docs/api/markdown.md)' },
];

export const TOKEN_CLASSES: TokenClassMap = {
  plain: '',
  keyword: 'text-signal-text font-semibold',
  function: 'font-semibold',
  operator: 'text-signal-text',
  punctuation: 'text-ink-muted',
  constant: 'text-signal-text',
  type: 'font-bold',
  attribute: 'italic',
  deleted: 'line-through text-ink-muted',
  string: 'text-ink bg-ink/5',
  number: 'text-signal-text',
  tag: 'underline decoration-signal underline-offset-2',
  property: 'font-medium',
  variable: 'text-signal-text',
  meta: 'text-ink-muted',
  comment: 'text-ink-muted italic',
  inserted: 'text-signal-text',
};

export const CTA_LINKS = {
  docs: '/docs',
  quickStart: '/docs/getting-started/quick-start',
  playground: '/playground',
  performance: '/docs/guides/performance',
  components: '/docs/guides/custom-components',
  agents: '/docs/ai/ai-ready-docs',
  benchmarks: '/docs/resources/comparison#benchmarks',
};
