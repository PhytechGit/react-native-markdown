import {
  DRACULA,
  GITHUB_DARK,
  GITHUB_LIGHT,
  ONE_DARK,
  ONE_LIGHT,
} from '@phytech/react-native-markdown';

import type { CalloutTone, CodeThemeOption, Demo, SchemeOption } from '~/typescript/demo.types';

const OVERVIEW = `# Markdown, beautifully

A **pure JS** renderer for *React Native* and the web, with ~~no native modules~~ zero native code. Inline \`code\`, [links](https://github.com "GitHub") and autolinks like https://reactnative.dev all work.

## Lists

1. Ordered lists keep their numbering
2. And nest naturally
   - Bullets change per level
     - Third level
3. Back to the top

- [x] Task lists are interactive
- [ ] Tap a checkbox to toggle it
- [ ] Every task reports its index

> Blockquotes are subtle, with a soft accent bar.
> They can hold **any** markdown.

## Code

\`\`\`tsx
import { Markdown } from '@phytech/react-native-markdown';

export const Answer = ({ text }: { text: string }) => (
  <Markdown onLinkPress={(url) => console.log(url)}>{text}</Markdown>
);
\`\`\`

## Tables

| Feature | Status | Notes |
|:--|:-:|--:|
| Headings | ✓ | h1 – h6 |
| Links | ✓ | \`onLinkPress\` |
| Images | ✓ | auto aspect ratio |
| Tables | ✓ | scroll + alignment |
| Code | ✓ | copy button |

## Images

![Mountains at dawn](https://picsum.photos/id/1018/1200/700)

---

###### Built for chat, docs and everything in between.
`;

const CODE = `# Syntax highlighting

Zero dependencies, 18 language families, and themes that follow light and dark mode.

\`\`\`tsx
import { Markdown } from '@phytech/react-native-markdown';

interface AnswerProps {
  text: string;
  isStreaming?: boolean;
}

// Renders an AI answer with links handled in-app
export const Answer = ({ text, isStreaming = false }: AnswerProps) => (
  <Markdown selectable onLinkPress={(url) => openInApp(url)}>
    {isStreaming ? \`\${text}▍\` : text}
  </Markdown>
);
\`\`\`

\`\`\`python
@dataclass
class Plot:
    name: str
    moisture: float = 0.0

def needs_irrigation(plot: Plot, threshold=0.2) -> bool:
    """Return True when the plot is too dry."""
    return plot.moisture < threshold  # simple rule
\`\`\`

\`\`\`json
{
  "plot": "North",
  "moisture": 0.18,
  "irrigate": true,
  "valves": [1, 2, 3],
  "notes": null
}
\`\`\`

\`\`\`bash
# install and run the playground
pnpm add @phytech/react-native-markdown
pnpm expo start --web --port 4500
echo "done in $SECONDS seconds"
\`\`\`

\`\`\`sql
SELECT p.name, AVG(r.moisture) AS avg_moisture
FROM plots p
JOIN readings r ON r.plot_id = p.id
WHERE r.taken_at > NOW() - INTERVAL '7 days'
GROUP BY p.name
ORDER BY avg_moisture ASC
LIMIT 10;
\`\`\`

\`\`\`kotlin
data class Valve(val id: Int, val isOpen: Boolean = false)

fun Valve.toggle(): Valve = copy(isOpen = !isOpen)
\`\`\`

\`\`\`yaml
name: CI
on:
  push:
    branches: [main]
jobs:
  test:
    runs-on: ubuntu-latest # fast enough
    steps:
      - uses: actions/checkout@v4
      - run: pnpm test
\`\`\`

\`\`\`diff
- const theme = LIGHT_THEME;
+ const theme = createTheme({ colors: { accent: '#16A34A' } });
\`\`\`

\`\`\`html
<button class="primary" disabled>
  Save &amp; continue
</button>
\`\`\`
`;

const RTL = `# תמיכה מלאה בעברית

הספרייה מזהה את **כיוון הטקסט** בכל בלוק לפי התו החזק הראשון, כך שמשפט עם מילים ב-English באמצע נשאר קריא.

## רשימות

1. התבליטים עוברים לצד ימין
2. גם רשימות מקוננות
   - פריט פנימי עם \`inline code\`
3. וגם [קישורים](https://he.wikipedia.org)

- [x] משימה שהושלמה
- [ ] משימה פתוחה

> ציטוט בעברית, עם פס הדגשה בצד הנכון.

## טבלה

| שם | כמות | הערה |
|:--|:-:|--:|
| תפוחים | 12 | **טריים** |
| בננות | 7 | מיובאות |

## קוד נשאר משמאל לימין

\`\`\`js
const greeting = 'שלום עולם';
\`\`\`

This paragraph starts in English, so it stays left-to-right even inside a Hebrew document.
`;

const COMPONENTS = `# Custom components

Register any React component and call it from markdown. The fenced syntax is the easiest for LLMs:

\`\`\`chart
{
  "title": "Weekly irrigation",
  "unit": "mm",
  "data": [
    { "label": "Sun", "value": 12 },
    { "label": "Mon", "value": 18 },
    { "label": "Tue", "value": 9 },
    { "label": "Wed", "value": 22 },
    { "label": "Thu", "value": 15 }
  ]
}
\`\`\`

Directives wrap regular markdown:

:::callout{tone=warning title="Heads up"}
Soil moisture is **below 20%** in two plots. Consider irrigating tonight.
:::

And registered tags work too:

<Chart title="Yield (t/ha)" data='[{"label":"2024","value":4.1},{"label":"2025","value":4.8},{"label":"2026","value":5.6}]' />

Invalid props fall back to a code block instead of crashing:

\`\`\`chart
{ "data": "not an array" }
\`\`\`
`;

const EXTRAS = `# Alerts, footnotes and math

## Alerts

> [!NOTE]
> GitHub-style alerts render as soft, colored callouts.

> [!TIP]
> They work with **any** markdown inside, including \`code\`.

> [!IMPORTANT]
> Irrigation windows are calculated per plot.

> [!WARNING]
> Pressure is dropping in valve 3.

> [!CAUTION]
> Do not irrigate during frost alerts.

## Footnotes

Crop water stress is measured from trunk diameter changes[^dendro], and soil sensors add the missing context[^soil]. Tap a reference to jump to its note.

[^dendro]: Dendrometers measure micro-variations in the trunk.
[^soil]: Moisture, temperature and salinity at several depths.

## Math

Inline math like $E = mc^2$, $\\alpha + \\beta \\le \\gamma$ and $x_1, x_2, \\ldots, x_n$ stays in the text flow.

$$
\\sum_{i=1}^{n} x_i^2 \\ge \\frac{1}{n} \\left( \\sum_{i=1}^{n} x_i \\right)^2
$$

$$
\\sqrt{a^2 + b^2} \\approx \\pi r^2 \\cdot \\Delta t
$$

## Anchors

Jump back to [the alerts](#alerts) or to [the footnotes](#footnotes).
`;

const STREAMING = `## Streaming answer

Here is the irrigation summary you asked for. The parser repairs **partial markdown** while tokens arrive, and every finished block is memoized.

| Plot | Moisture | Action |
|:--|:-:|:--|
| North | 18% | Irrigate |
| South | 31% | Hold |
| East | 24% | Monitor |

\`\`\`chart
{
  "title": "Moisture by plot",
  "unit": "%",
  "data": [
    { "label": "North", "value": 18 },
    { "label": "South", "value": 31 },
    { "label": "East", "value": 24 }
  ]
}
\`\`\`

:::callout{tone=success title="Recommendation"}
Irrigate **North** for 40 minutes tonight.
:::

1. Check valve pressure
2. Confirm the schedule
3. Review results tomorrow morning
`;

export const DEMOS: readonly Demo[] = [
  { id: 'overview', title: 'Overview', markdown: OVERVIEW, isStreaming: false },
  { id: 'code', title: 'Code', markdown: CODE, isStreaming: false },
  { id: 'rtl', title: 'RTL', markdown: RTL, isStreaming: false },
  { id: 'components', title: 'Components', markdown: COMPONENTS, isStreaming: false },
  { id: 'extras', title: 'Extras', markdown: EXTRAS, isStreaming: false },
  { id: 'streaming', title: 'Streaming', markdown: STREAMING, isStreaming: true },
];

export const SCHEME_OPTIONS: readonly SchemeOption[] = [
  { value: 'auto', label: 'Auto' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export const CODE_THEME_OPTIONS: readonly CodeThemeOption[] = [
  { value: 'github', label: 'GitHub', themes: { light: GITHUB_LIGHT, dark: GITHUB_DARK } },
  { value: 'one', label: 'One', themes: { light: ONE_LIGHT, dark: ONE_DARK } },
  { value: 'dracula', label: 'Dracula', themes: { light: DRACULA, dark: DRACULA } },
];

export const STREAM_CHUNK_SIZE = 6;

export const STREAM_INTERVAL_MS = 24;

export const CHART_HEIGHT = 140;

export const CONTENT_MAX_WIDTH = 760;

export const TAB_INDICATOR_HEIGHT = 2;

export const LABELS = {
  appTitle: 'Markdown Playground',
  appSubtitle: '@phytech/react-native-markdown',
  appearance: 'Appearance',
  codeTheme: 'Code theme',
  restartStream: 'Restart stream',
  copied: 'Copied',
  copy: 'Copy',
};

export const CALLOUT_TONES: readonly CalloutTone[] = ['info', 'warning', 'success'];

export const CALLOUT_TONE_COLORS: Record<CalloutTone, string> = {
  info: '#3B82F6',
  warning: '#F59E0B',
  success: '#10B981',
};

export const CALLOUT_BORDER_WIDTH = 3;

export const TASK_MARKER_PATTERN = /^(\s*(?:[-*+]|\d+[.)])\s+)\[( |x|X)\]/gm;
