import { OPENING_FENCE_PATTERN, WHITESPACE_PATTERN } from '@/core/constants/parser.constants';
import type { FenceInfo } from '@/core/typescript/parser.types';

export const isFenceClosed = (raw: string): boolean => {
  const opening = raw.match(OPENING_FENCE_PATTERN)?.[1];
  if (!opening) {
    return true;
  }
  const lines = raw.trimEnd().split('\n');
  if (lines.length < 2) {
    return false;
  }
  const lastLine = (lines[lines.length - 1] ?? '').trim();
  const fenceChar = opening[0] ?? '`';
  return lastLine.length >= opening.length && [...lastLine].every((char) => char === fenceChar);
};

export const parseFenceInfo = (info: string | undefined): FenceInfo => {
  const trimmed = info?.trim() ?? '';
  if (!trimmed) {
    return { lang: null, meta: null };
  }
  const [lang = '', ...rest] = trimmed.split(WHITESPACE_PATTERN);
  const meta = rest.join(' ');
  return { lang: lang || null, meta: meta || null };
};
