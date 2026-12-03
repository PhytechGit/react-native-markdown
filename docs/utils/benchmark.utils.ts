import type { BenchmarkUnit } from '@/typescript/benchmark.types';

export const toBarPercent = (value: number, max: number, minPercent: number): number =>
  max <= 0 ? minPercent : Math.max((value / max) * 100, minPercent);

export const formatBenchmarkValue = (value: number, unit: BenchmarkUnit): string => {
  if (unit === 'components') {
    return value.toLocaleString('en-US');
  }
  return `${value < 10 ? value.toFixed(2) : value.toFixed(1)} ms`;
};

export const formatSlowdown = (
  value: number,
  fastest: number,
  minRatio: number,
  wholeThreshold: number,
): string | null => {
  const ratio = fastest > 0 ? value / fastest : 0;
  if (ratio < minRatio) {
    return null;
  }
  return `${ratio >= wholeThreshold ? Math.round(ratio) : ratio.toFixed(1)}×`;
};
