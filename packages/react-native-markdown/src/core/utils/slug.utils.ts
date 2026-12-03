import { SLUG_STRIP_PATTERN, WHITESPACE_PATTERN } from '@/core/constants/parser.constants';
import type { Slugger } from '@/core/typescript/parser.types';

export const toSlug = (text: string): string =>
  text.trim().toLowerCase().replace(SLUG_STRIP_PATTERN, '').replace(WHITESPACE_PATTERN, '-');

export const createSlugger = (): Slugger => {
  const occurrences = new Map<string, number>();
  return {
    slug: (text: string) => {
      const base = toSlug(text);
      const count = occurrences.get(base) ?? 0;
      occurrences.set(base, count + 1);
      return count === 0 ? base : `${base}-${count}`;
    },
  };
};
