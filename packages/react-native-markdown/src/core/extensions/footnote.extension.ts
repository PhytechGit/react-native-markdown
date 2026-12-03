import type { TokenizerExtension } from 'marked';

import {
  FOOTNOTE_CONTINUATION_INDENT_PATTERN,
  FOOTNOTE_DEFINITION_EXTENSION_NAME,
  FOOTNOTE_DEFINITION_PATTERN,
  FOOTNOTE_DEFINITION_START_PATTERN,
  FOOTNOTE_REFERENCE_EXTENSION_NAME,
  FOOTNOTE_REFERENCE_MARKER,
  FOOTNOTE_REFERENCE_PATTERN,
} from '@/core/constants/parser.constants';
import type {
  FootnoteDefinitionToken,
  FootnoteReferenceToken,
} from '@/core/typescript/tokens.types';
import { findBlockStart } from '@/core/utils/extension.utils';

export const footnoteDefinitionExtension: TokenizerExtension = {
  name: FOOTNOTE_DEFINITION_EXTENSION_NAME,
  level: 'block',
  start(src) {
    return findBlockStart(src, FOOTNOTE_DEFINITION_START_PATTERN);
  },
  tokenizer(src): FootnoteDefinitionToken | undefined {
    const match = FOOTNOTE_DEFINITION_PATTERN.exec(src);
    if (!match) {
      return undefined;
    }
    const content = (match[2] ?? '').replace(FOOTNOTE_CONTINUATION_INDENT_PATTERN, '\n');
    return {
      type: FOOTNOTE_DEFINITION_EXTENSION_NAME,
      raw: match[0],
      id: match[1] ?? '',
      tokens: this.lexer.blockTokens(content, []),
    };
  },
};

export const footnoteReferenceExtension: TokenizerExtension = {
  name: FOOTNOTE_REFERENCE_EXTENSION_NAME,
  level: 'inline',
  start(src) {
    const index = src.indexOf(FOOTNOTE_REFERENCE_MARKER);
    return index === -1 ? undefined : index;
  },
  tokenizer(src): FootnoteReferenceToken | undefined {
    const match = FOOTNOTE_REFERENCE_PATTERN.exec(src);
    return match
      ? { type: FOOTNOTE_REFERENCE_EXTENSION_NAME, raw: match[0], id: match[1] ?? '' }
      : undefined;
  },
};
