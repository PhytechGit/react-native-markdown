import type { TokenizerExtension, TokenizerThis } from 'marked';

import {
  DIRECTIVE_CONTAINER_OPEN_PATTERN,
  DIRECTIVE_EXTENSION_NAME,
  DIRECTIVE_FENCE_LINE_PATTERN,
  DIRECTIVE_LEAF_PATTERN,
  DIRECTIVE_START_PATTERN,
  TRAILING_NEWLINES_PATTERN,
} from '@/core/constants/parser.constants';
import type { ComponentToken, DirectiveClose } from '@/core/typescript/tokens.types';
import { parseAttributes, unwrapBraces } from '@/core/utils/attributes.utils';
import { findBlockStart } from '@/core/utils/extension.utils';

const findContainerClose = (rest: string): DirectiveClose | null => {
  let depth = 1;
  for (const match of rest.matchAll(DIRECTIVE_FENCE_LINE_PATTERN)) {
    depth += match[1] ? 1 : -1;
    if (depth === 0) {
      const lineEnd = match.index + match[0].length;
      const trailing = TRAILING_NEWLINES_PATTERN.exec(rest.slice(lineEnd))?.[0].length ?? 0;
      return {
        contentEnd: Math.max(match.index - 1, 0),
        end: lineEnd + trailing,
      };
    }
  }
  return null;
};

const tokenizeContainer = (
  context: TokenizerThis,
  src: string,
  open: RegExpMatchArray,
): ComponentToken => {
  const header = open[0];
  const rest = src.slice(header.length);
  const closing = findContainerClose(rest);
  const content = closing ? rest.slice(0, closing.contentEnd) : rest;
  return {
    type: 'directive',
    raw: closing ? src.slice(0, header.length + closing.end) : src,
    name: open[1] ?? '',
    attributes: parseAttributes(unwrapBraces(open[2] ?? '')),
    content,
    isClosed: closing !== null,
    tokens: context.lexer.blockTokens(content, []),
  };
};

const tokenizeLeaf = (leaf: RegExpMatchArray): ComponentToken => ({
  type: 'directive',
  raw: leaf[0],
  name: leaf[1] ?? '',
  attributes: parseAttributes(unwrapBraces(leaf[2] ?? '')),
  content: '',
  isClosed: true,
  tokens: [],
});

export const directiveExtension: TokenizerExtension = {
  name: DIRECTIVE_EXTENSION_NAME,
  level: 'block',
  start(src) {
    return findBlockStart(src, DIRECTIVE_START_PATTERN);
  },
  tokenizer(src) {
    const open = DIRECTIVE_CONTAINER_OPEN_PATTERN.exec(src);
    if (open) {
      return tokenizeContainer(this, src, open);
    }
    const leaf = DIRECTIVE_LEAF_PATTERN.exec(src);
    return leaf ? tokenizeLeaf(leaf) : undefined;
  },
};
