import type { TokenizerExtension } from 'marked';

import {
  INLINE_MATH_EXTENSION_NAME,
  INLINE_MATH_PATTERNS,
  INLINE_MATH_START_CHARS,
  MATH_BLOCK_BRACKET_PATTERN,
  MATH_BLOCK_DOLLAR_PATTERN,
  MATH_BLOCK_EXTENSION_NAME,
  MATH_BLOCK_START_PATTERN,
} from '@/core/constants/parser.constants';
import type { InlineMathToken, MathBlockToken } from '@/core/typescript/tokens.types';
import { findBlockStart } from '@/core/utils/extension.utils';

const findInlineMathStart = (src: string) => {
  const indexes = INLINE_MATH_START_CHARS.map((marker) => src.indexOf(marker)).filter(
    (index) => index !== -1,
  );
  return indexes.length ? Math.min(...indexes) : undefined;
};

export const mathBlockExtension: TokenizerExtension = {
  name: MATH_BLOCK_EXTENSION_NAME,
  level: 'block',
  start(src) {
    return findBlockStart(src, MATH_BLOCK_START_PATTERN);
  },
  tokenizer(src): MathBlockToken | undefined {
    const match = MATH_BLOCK_DOLLAR_PATTERN.exec(src) ?? MATH_BLOCK_BRACKET_PATTERN.exec(src);
    if (!match) {
      return undefined;
    }
    return {
      type: MATH_BLOCK_EXTENSION_NAME,
      raw: match[0],
      text: (match[1] ?? '').trim(),
      isClosed: Boolean(match[2]),
    };
  },
};

export const inlineMathExtension: TokenizerExtension = {
  name: INLINE_MATH_EXTENSION_NAME,
  level: 'inline',
  start: findInlineMathStart,
  tokenizer(src): InlineMathToken | undefined {
    for (const pattern of INLINE_MATH_PATTERNS) {
      const match = pattern.exec(src);
      if (match) {
        return { type: INLINE_MATH_EXTENSION_NAME, raw: match[0], text: (match[1] ?? '').trim() };
      }
    }
    return undefined;
  },
};
