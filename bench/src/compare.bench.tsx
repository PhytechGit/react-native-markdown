import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { act, type ReactElement } from 'react';
import { createRoot, type Root, type TestNode } from 'test-renderer';

import { DOCUMENTS } from './documents';
import { describeEnvironment } from './environment';
import {
  BASELINE_PARSERS,
  COMPETITOR_PARSERS,
  OUR_INCREMENTAL_PARSER,
  OUR_PARSER,
  type Parser,
  RENDERERS,
  type Renderer,
} from './libraries';
import { countLastCommitRenders } from './renderCounter';
import {
  formatMs,
  formatRatio,
  markdownTable,
  mean,
  median,
  percentile,
  sample,
  streamPrefixes,
  time,
} from './stats';

const QUICK = process.env.BENCH_QUICK === '1';
const CHUNK_SIZE = 20;
const PARSE_RUNS = QUICK ? { warmup: 2, iterations: 5 } : { warmup: 10, iterations: 30 };
const STREAM_PARSE_PASSES = QUICK ? [1, 1, 1] : [10, 5, 3];
const INITIAL_RENDER_RUNS = QUICK ? { warmup: 1, iterations: 3 } : { warmup: 3, iterations: 10 };
const STREAM_RENDER_PASSES = QUICK ? [1, 1, 0] : [3, 2, 1];
const RESULTS_PATH = join(__dirname, '..', 'results.md');

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const sections: string[] = [];
const report = (text: string) => {
  sections.push(text);
  process.stdout.write(`${text}\n\n`);
};

const consoleMessages = new Map<string, Set<string>>();
let currentLabel = '';
const collectConsole = (message: unknown) => {
  const messages = consoleMessages.get(currentLabel) ?? new Set<string>();
  messages.add(String(message).split('\n')[0]?.slice(0, 160) ?? '');
  consoleMessages.set(currentLabel, messages);
};

const renderSync = (root: Root, element: ReactElement) =>
  time(() => act(() => root.render(element)));

const unmount = (root: Root) => act(() => root.unmount());

const streamParse = (parser: Parser, prefixes: string[]) => {
  const parse = parser.create();
  return prefixes.map((prefix) => time(() => parse(prefix)));
};

const streamRender = (renderer: Renderer, prefixes: string[]) => {
  const root = createRoot();
  const durations: number[] = [];
  const renders: number[] = [];
  for (const prefix of prefixes) {
    durations.push(renderSync(root, renderer.element(prefix)));
    renders.push(countLastCommitRenders(root));
  }
  unmount(root);
  return { durations, renders };
};

const collectText = (node: TestNode): string =>
  typeof node === 'string' ? node : node.children.map(collectText).join('');

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

const summarizePasses = (passes: number[][]) => {
  const all = passes.flat();
  return {
    total: median(passes.map(sum)),
    chunkMean: mean(all),
    chunkP95: percentile(all, 0.95),
  };
};

beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation(collectConsole);
  jest.spyOn(console, 'warn').mockImplementation(collectConsole);
  report(
    [
      '# React Native Markdown benchmark',
      `Generated ${new Date().toISOString().slice(0, 10)}${QUICK ? ' (BENCH_QUICK=1, low iteration counts)' : ''}.`,
      describeEnvironment(),
      `- Documents: ${DOCUMENTS.map((doc) => `${doc.label} = ${doc.source.length} chars`).join(', ')}; streaming chunk = ${CHUNK_SIZE} chars`,
    ].join('\n\n'),
  );
});

afterAll(() => {
  jest.restoreAllMocks();
  const warnings = [...consoleMessages]
    .map(([label, messages]) => `- ${label || 'setup'}: ${[...messages].join(' / ')}`)
    .join('\n');
  if (warnings) report(`## Console warnings/errors emitted (dev mode)\n\n${warnings}`);
  writeFileSync(RESULTS_PATH, `${sections.join('\n\n')}\n`);
});

describe('React Native Markdown comparison', () => {
  it('0. every renderer shows the whole document', () => {
    const source = DOCUMENTS[0]?.source ?? '';
    const expected = [
      'What the data shows',
      'Add a second pulse',
      'planPulses',
      'compare stress hours',
    ];
    for (const renderer of RENDERERS) {
      currentLabel = renderer.label;
      const root = createRoot();
      act(() => root.render(renderer.element(source)));
      const text = collectText(root.container);
      unmount(root);
      expect({
        renderer: renderer.label,
        missing: expected.filter((part) => !text.includes(part)),
      }).toEqual({
        renderer: renderer.label,
        missing: [],
      });
    }
  });

  it('1. parse: full document', () => {
    const parsers = [OUR_PARSER, ...COMPETITOR_PARSERS, ...BASELINE_PARSERS];
    const rows = parsers.map((parser) => {
      currentLabel = parser.label;
      const medians = DOCUMENTS.map(({ source }) => {
        const parse = parser.create();
        return median(sample(() => parse(source), PARSE_RUNS.warmup, PARSE_RUNS.iterations));
      });
      return { label: parser.label, medians };
    });
    const ours = rows[0]?.medians ?? [];
    report(
      [
        `## 1. Parse a complete document (median of ${PARSE_RUNS.iterations} runs, lower is better)`,
        markdownTable(
          [
            'Parser',
            ...DOCUMENTS.map((doc) => doc.label),
            `${DOCUMENTS.at(-1)?.label} time vs ours`,
          ],
          rows.map(({ label, medians }) => [
            label,
            ...medians.map(formatMs),
            formatRatio(medians.at(-1) ?? Number.NaN, ours.at(-1) ?? Number.NaN),
          ]),
        ),
      ].join('\n\n'),
    );
    expect(rows).toHaveLength(parsers.length);
  });

  it('2. parse: streaming simulation', () => {
    const tables = DOCUMENTS.map(({ label, source }, docIndex) => {
      const prefixes = streamPrefixes(source, CHUNK_SIZE);
      const passes = STREAM_PARSE_PASSES[docIndex] ?? 1;
      const rows = [OUR_PARSER, OUR_INCREMENTAL_PARSER, ...COMPETITOR_PARSERS].map((parser) => {
        currentLabel = parser.label;
        if (!QUICK) streamParse(parser, prefixes);
        return {
          label: parser.label,
          ...summarizePasses(Array.from({ length: passes }, () => streamParse(parser, prefixes))),
        };
      });
      const incremental = rows[1]?.total ?? Number.NaN;
      return [
        `### ${label} (${prefixes.length} chunks, median of ${passes} passes)`,
        markdownTable(
          ['Parser', 'Total', 'Per chunk mean', 'Per chunk p95', 'Total vs incremental'],
          rows.map((row) => [
            row.label,
            formatMs(row.total),
            formatMs(row.chunkMean),
            formatMs(row.chunkP95),
            formatRatio(row.total, incremental),
          ]),
        ),
      ].join('\n\n');
    });
    report(
      [
        `## 2. Streaming parse: the text grows by ${CHUNK_SIZE} chars and is parsed after every chunk`,
        ...tables,
      ].join('\n\n'),
    );
    expect(tables).toHaveLength(DOCUMENTS.length);
  });

  it('3. render: initial mount of a complete document', () => {
    const renderers = RENDERERS.filter((renderer) => renderer.phases.includes('initial'));
    const rows = renderers.map((renderer) => {
      currentLabel = renderer.label;
      let components = 0;
      const medians = DOCUMENTS.map(({ source }) => {
        const mount = () => {
          const root = createRoot();
          const duration = renderSync(root, renderer.element(source));
          components = countLastCommitRenders(root);
          unmount(root);
          return duration;
        };
        for (let run = 0; run < INITIAL_RENDER_RUNS.warmup; run += 1) mount();
        return median(Array.from({ length: INITIAL_RENDER_RUNS.iterations }, mount));
      });
      return { label: renderer.label, medians, components };
    });
    report(
      [
        `## 3. Initial render of a complete document (median of ${INITIAL_RENDER_RUNS.iterations} mounts)`,
        markdownTable(
          [
            'Renderer',
            ...DOCUMENTS.map((doc) => doc.label),
            `Components rendered (${DOCUMENTS.at(-1)?.label})`,
          ],
          rows.map(({ label, medians, components }) => [
            label,
            ...medians.map(formatMs),
            String(components),
          ]),
        ),
      ].join('\n\n'),
    );
    expect(rows).toHaveLength(renderers.length);
  });

  it('4. render: streaming simulation', () => {
    const renderers = RENDERERS.filter((renderer) => renderer.phases.includes('stream'));
    const warmupPrefixes = streamPrefixes(DOCUMENTS[0]?.source ?? '', CHUNK_SIZE);
    const tables = DOCUMENTS.flatMap(({ label, source }, docIndex) => {
      const passes = STREAM_RENDER_PASSES[docIndex] ?? 0;
      if (passes === 0) return [];
      const prefixes = streamPrefixes(source, CHUNK_SIZE);
      const rows = renderers.map((renderer) => {
        currentLabel = renderer.label;
        streamRender(renderer, warmupPrefixes);
        const results = Array.from({ length: passes }, () => streamRender(renderer, prefixes));
        const renders = results[0]?.renders ?? [];
        return {
          label: renderer.label,
          ...summarizePasses(results.map((result) => result.durations)),
          rendersPerChunk: mean(renders),
          rendersTotal: sum(renders),
        };
      });
      return [
        `### ${label} (${prefixes.length} chunks, median of ${passes} pass${passes > 1 ? 'es' : ''})`,
        markdownTable(
          [
            'Renderer',
            'Total',
            'Per chunk mean',
            'Per chunk p95',
            'Components rendered per chunk',
            'Components rendered total',
          ],
          rows.map((row) => [
            row.label,
            formatMs(row.total),
            formatMs(row.chunkMean),
            formatMs(row.chunkP95),
            row.rendersPerChunk.toFixed(0),
            String(row.rendersTotal),
          ]),
        ),
      ].join('\n\n');
    });
    report(
      [
        `## 4. Streaming render: the component re-renders after every ${CHUNK_SIZE}-char chunk`,
        ...tables,
      ].join('\n\n'),
    );
    expect(tables.length).toBeGreaterThan(0);
  });
});
