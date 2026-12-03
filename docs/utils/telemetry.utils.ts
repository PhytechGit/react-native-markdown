export const countReusedBlocks = (previous: readonly object[], next: readonly object[]): number =>
  next.filter((block, index) => previous[index] === block).length;

export const pushSample = (samples: readonly number[], value: number, limit: number): number[] =>
  [...samples, value].slice(-limit);

export const average = (samples: readonly number[]): number =>
  samples.length === 0 ? 0 : samples.reduce((sum, value) => sum + value, 0) / samples.length;

export const formatMs = (value: number, decimals: number): string => value.toFixed(decimals);

export const getReplayPrefixes = (text: string, step: number): string[] => {
  const prefixes: string[] = [];
  for (let length = Math.min(step, text.length); length < text.length; length += step) {
    prefixes.push(text.slice(0, length));
  }
  return [...prefixes, text];
};
