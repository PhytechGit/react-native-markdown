export type BenchmarkLibrary = 'ours' | 'oursNoHighlight' | 'renderer' | 'display' | 'marked';

export type BenchmarkUnit = 'ms' | 'components';

export type BenchmarkChartId = 'streamingRender' | 'componentsPerChunk' | 'initialRender' | 'parse';

export interface BenchmarkBar {
  library: BenchmarkLibrary;
  value: number;
  note?: string;
}

export interface BenchmarkGroup {
  label: string;
  bars: readonly BenchmarkBar[];
}

export interface BenchmarkChartData {
  title: string;
  description: string;
  unit: BenchmarkUnit;
  groups: readonly BenchmarkGroup[];
}

export interface BenchmarkHighlight {
  value: string;
  label: string;
  detail: string;
}
