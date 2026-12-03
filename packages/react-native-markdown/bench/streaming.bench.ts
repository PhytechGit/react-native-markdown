import { performance } from 'node:perf_hooks';

import { createIncrementalParser, parseMarkdown } from '@/core';

const SECTION = `## Plot report

Moisture is **below target** in the [north field](https://example.com) and \`valve-3\` needs attention.

- Check pressure
- Confirm the schedule
  - Nested follow-up

| Plot | Moisture | Action |
|:--|:-:|--:|
| North | 18% | Irrigate |
| South | 31% | Hold |

\`\`\`ts
const shouldIrrigate = (moisture: number) => moisture < 0.2;
\`\`\`

> [!TIP]
> Irrigate at night to reduce evaporation.

`;

const CHUNK_SIZES = [4, 16, 64];
const SECTION_COUNTS = [5, 20, 80];

const measure = (run: () => void) => {
  const start = performance.now();
  run();
  return performance.now() - start;
};

const streamWith = (source: string, chunkSize: number, parse: (text: string) => void) => {
  for (let end = chunkSize; end < source.length + chunkSize; end += chunkSize) {
    parse(source.slice(0, end));
  }
};

const formatMs = (value: number) => `${value.toFixed(3)}ms`;

describe('streaming benchmark', () => {
  it('compares incremental and full parsing per chunk', () => {
    const rows = SECTION_COUNTS.flatMap((sections) => {
      const source = SECTION.repeat(sections);
      return CHUNK_SIZES.map((chunkSize) => {
        const chunks = Math.ceil(source.length / chunkSize);
        const full = measure(() => streamWith(source, chunkSize, (text) => parseMarkdown(text)));
        const parser = createIncrementalParser();
        const incremental = measure(() => streamWith(source, chunkSize, parser.parse));
        return {
          characters: source.length,
          chunkSize,
          chunks,
          fullPerChunk: formatMs(full / chunks),
          incrementalPerChunk: formatMs(incremental / chunks),
          speedup: `${(full / incremental).toFixed(1)}x`,
        };
      });
    });
    console.table(rows);
    expect(rows).toHaveLength(SECTION_COUNTS.length * CHUNK_SIZES.length);
  });
});
