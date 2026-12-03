import type {
  BenchmarkChartData,
  BenchmarkChartId,
  BenchmarkHighlight,
  BenchmarkLibrary,
} from '@/typescript/benchmark.types';

export const BENCHMARK_LIBRARY_LABELS: Record<BenchmarkLibrary, string> = {
  ours: '@phytech/react-native-markdown',
  oursNoHighlight: '@phytech/react-native-markdown',
  renderer: 'react-native-markdown-renderer',
  display: 'react-native-markdown-display',
  marked: 'react-native-marked',
};

export const BENCHMARK_LIBRARY_COLORS: Record<BenchmarkLibrary, string> = {
  ours: 'bg-signal',
  oursNoHighlight: 'bg-signal/55',
  renderer: 'bg-bench-renderer',
  display: 'bg-bench-display',
  marked: 'bg-bench-marked',
};

export const OUR_BADGE_LABEL = 'This library';

export const OUR_LIBRARIES: ReadonlySet<BenchmarkLibrary> = new Set(['ours', 'oursNoHighlight']);

export const MIN_SLOWDOWN_RATIO = 1.1;

export const WHOLE_RATIO_THRESHOLD = 10;

export const MIN_BAR_PERCENT = 1;

export const BENCHMARK_HIGHLIGHTS: readonly BenchmarkHighlight[] = [
  {
    value: '19–26×',
    label: 'faster per chunk while streaming',
    detail: 'A 32k-character answer costs 0.62 ms per chunk, against 11.7 to 16.1 ms.',
  },
  {
    value: '25',
    label: 'components re-rendered per chunk',
    detail: 'The other libraries re-render 1,270 to 1,959, and the number grows with the answer.',
  },
  {
    value: '≈ 1×',
    label: 'for static content',
    detail: 'Parsing and the first render of a finished document are on par.',
  },
];

export const BENCHMARK_CHARTS: Record<BenchmarkChartId, BenchmarkChartData> = {
  streamingRender: {
    title: 'Streaming render',
    description: 'Time per chunk while the answer grows by 20 characters. Lower is better.',
    unit: 'ms',
    groups: [
      {
        label: '8k-character answer',
        bars: [
          { library: 'ours', value: 0.23 },
          { library: 'renderer', value: 3.05 },
          { library: 'marked', value: 3.75 },
          { library: 'display', value: 3.83 },
        ],
      },
      {
        label: '32k-character answer',
        bars: [
          { library: 'ours', value: 0.62 },
          { library: 'renderer', value: 11.7 },
          { library: 'display', value: 14 },
          { library: 'marked', value: 16.1 },
        ],
      },
    ],
  },
  componentsPerChunk: {
    title: 'Work per chunk',
    description: 'Components rendered again on every chunk while streaming. Lower is better.',
    unit: 'components',
    groups: [
      {
        label: '8k-character answer',
        bars: [
          { library: 'ours', value: 26 },
          { library: 'display', value: 330 },
          { library: 'renderer', value: 348 },
          { library: 'marked', value: 507 },
        ],
      },
      {
        label: '32k-character answer',
        bars: [
          { library: 'ours', value: 25 },
          { library: 'display', value: 1270 },
          { library: 'renderer', value: 1344 },
          { library: 'marked', value: 1959 },
        ],
      },
    ],
  },
  initialRender: {
    title: 'First render',
    description: 'Mounting a complete 32k-character document once. Lower is better.',
    unit: 'ms',
    groups: [
      {
        label: '32k-character document',
        bars: [
          { library: 'oursNoHighlight', value: 18.7, note: 'highlighting off' },
          { library: 'renderer', value: 20.5 },
          { library: 'display', value: 23.5 },
          { library: 'ours', value: 24.8 },
          { library: 'marked', value: 25.2 },
        ],
      },
    ],
  },
  parse: {
    title: 'Parse',
    description: 'Parsing a complete 32k-character document once. Lower is better.',
    unit: 'ms',
    groups: [
      {
        label: '32k-character document',
        bars: [
          { library: 'marked', value: 1.25, note: 'lexer only' },
          { library: 'ours', value: 2.13 },
          { library: 'display', value: 2.23 },
          { library: 'renderer', value: 2.34 },
        ],
      },
    ],
  },
};
