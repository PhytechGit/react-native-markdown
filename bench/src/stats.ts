import { performance } from 'node:perf_hooks';

export const time = (run: () => void) => {
  const start = performance.now();
  run();
  return performance.now() - start;
};

const sorted = (values: number[]) => [...values].sort((a, b) => a - b);

export const percentile = (values: number[], fraction: number) => {
  const ordered = sorted(values);
  const index = Math.min(ordered.length - 1, Math.ceil(fraction * ordered.length) - 1);
  return ordered[Math.max(index, 0)] ?? Number.NaN;
};

export const median = (values: number[]) => percentile(values, 0.5);

export const mean = (values: number[]) =>
  values.reduce((sum, value) => sum + value, 0) / Math.max(values.length, 1);

/** Runs `run` `warmup` times unmeasured, then `iterations` times, and returns every sample. */
export const sample = (run: () => void, warmup: number, iterations: number) => {
  for (let index = 0; index < warmup; index += 1) run();
  return Array.from({ length: iterations }, () => time(run));
};

/** Every prefix a streaming client would see when text arrives `chunkSize` characters at a time. */
export const streamPrefixes = (source: string, chunkSize: number) => {
  const prefixes: string[] = [];
  for (let end = chunkSize; end < source.length + chunkSize; end += chunkSize) {
    prefixes.push(source.slice(0, end));
  }
  return prefixes;
};

export const formatMs = (value: number) => {
  if (!Number.isFinite(value)) return 'n/a';
  if (value >= 100) return `${value.toFixed(0)} ms`;
  if (value >= 10) return `${value.toFixed(1)} ms`;
  return `${value.toFixed(2)} ms`;
};

export const formatRatio = (value: number, baseline: number) =>
  Number.isFinite(value) && Number.isFinite(baseline) && baseline > 0
    ? `${(value / baseline).toFixed(1)}x`
    : 'n/a';

// Column widths match Biome's Markdown formatter, so generated results pass `pnpm check`.
export const markdownTable = (headers: string[], rows: string[][]) => {
  const widths = headers.map((header, column) =>
    Math.max(3, header.length, ...rows.map((row) => row[column]?.length ?? 0)),
  );
  const pad = (cell: string, column: number) => {
    const width = widths[column] ?? 0;
    return column === 0 ? cell.padEnd(width) : cell.padStart(width);
  };
  const line = (cells: string[]) => `| ${cells.map(pad).join(' | ')} |`;
  const divider = widths.map((width, column) =>
    column === 0 ? `:${'-'.repeat(width - 1)}` : `${'-'.repeat(width - 1)}:`,
  );
  return [line(headers), `| ${divider.join(' | ')} |`, ...rows.map(line)].join('\n');
};
