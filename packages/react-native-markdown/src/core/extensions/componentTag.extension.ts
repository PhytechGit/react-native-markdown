import type { TokenizerExtension, TokenizerThis } from 'marked';

import {
  COMPONENT_TAG_EXTENSION_NAME,
  COMPONENT_TAG_NAME_PATTERN,
  COMPONENT_TAG_START_PATTERN,
  TRAILING_NEWLINES_PATTERN,
} from '@/core/constants/parser.constants';
import type { ComponentToken } from '@/core/typescript/tokens.types';
import { parseAttributes } from '@/core/utils/attributes.utils';
import { findBlockStart } from '@/core/utils/extension.utils';
import { findClosingTag, findOpenTagEnd } from '@/core/utils/tag.utils';

const withTrailingNewlines = (src: string, end: number) =>
  end + (src.slice(end).match(TRAILING_NEWLINES_PATTERN)?.[0].length ?? 0);

const createToken = (
  context: TokenizerThis,
  fields: Omit<ComponentToken, 'type' | 'tokens'>,
): ComponentToken => ({
  type: 'componentTag',
  ...fields,
  tokens: fields.content.trim() ? context.lexer.blockTokens(fields.content.trim(), []) : [],
});

const tokenizeTag = (context: TokenizerThis, src: string, name: string, nameEnd: number) => {
  const openTag = findOpenTagEnd(src, nameEnd);
  if (!openTag) {
    return createToken(context, {
      raw: src,
      name,
      attributes: parseAttributes(src.slice(nameEnd)),
      content: '',
      isClosed: false,
    });
  }
  const attributes = parseAttributes(src.slice(nameEnd, openTag.attributesEnd));
  if (openTag.isSelfClosing) {
    return createToken(context, {
      raw: src.slice(0, withTrailingNewlines(src, openTag.end)),
      name,
      attributes,
      content: '',
      isClosed: true,
    });
  }
  const closingTag = `</${name}>`;
  const closingIndex = findClosingTag(src, name, openTag.end);
  if (closingIndex === null) {
    return createToken(context, {
      raw: src,
      name,
      attributes,
      content: src.slice(openTag.end),
      isClosed: false,
    });
  }
  return createToken(context, {
    raw: src.slice(0, withTrailingNewlines(src, closingIndex + closingTag.length)),
    name,
    attributes,
    content: src.slice(openTag.end, closingIndex),
    isClosed: true,
  });
};

export const createComponentTagExtension = (
  componentNames: ReadonlySet<string>,
): TokenizerExtension => ({
  name: COMPONENT_TAG_EXTENSION_NAME,
  level: 'block',
  start(src) {
    return findBlockStart(src, COMPONENT_TAG_START_PATTERN);
  },
  tokenizer(src) {
    const match = COMPONENT_TAG_NAME_PATTERN.exec(src);
    const name = match?.[1];
    if (!match || !name || !componentNames.has(name)) {
      return undefined;
    }
    return tokenizeTag(this, src, name, match[0].length);
  },
});
