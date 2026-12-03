import type { HighlightKind, HighlightRule } from '@/core/typescript/highlight.types';

const toSticky = (pattern: RegExp, flags = '') =>
  new RegExp(pattern.source, `y${pattern.flags}${flags}`);

export const rule = (kind: HighlightKind, pattern: RegExp): HighlightRule => ({
  kind,
  pattern: toSticky(pattern),
});

export const groupRule = (kinds: readonly HighlightKind[], pattern: RegExp): HighlightRule => ({
  kinds,
  pattern: toSticky(pattern),
});

export const wordsRule = (
  kind: HighlightKind,
  words: readonly string[],
  isCaseInsensitive = false,
): HighlightRule => ({
  kind,
  pattern: new RegExp(`\\b(?:${words.join('|')})\\b`, isCaseInsensitive ? 'yi' : 'y'),
});
