import type { MarkedToken, Token } from 'marked';

import {
  FOOTNOTE_REFERENCE_EXTENSION_NAME,
  HTML_BREAK_TAG_PATTERN,
  HTML_TAG_PATTERN,
  INLINE_MATH_EXTENSION_NAME,
  SOFT_BREAK_PATTERN,
} from '@/core/constants/parser.constants';
import type { InlineNode } from '@/core/typescript/ast.types';
import type { FootnoteReferenceToken, InlineMathToken } from '@/core/typescript/tokens.types';
import { decodeHtmlEntities } from '@/core/utils/entities.utils';
import { mergeAdjacentText } from '@/core/utils/text.utils';
import { isCustomToken } from '@/core/utils/tokens.utils';
import { isSafeUrl } from '@/core/utils/url.utils';

const toText = (value: string, softBreak: string): InlineNode => ({
  type: 'text',
  value: decodeHtmlEntities(value).replace(SOFT_BREAK_PATTERN, softBreak),
});

const toInlineHtml = (html: string): InlineNode[] => {
  if (HTML_BREAK_TAG_PATTERN.test(html.trim())) {
    return [{ type: 'break' }];
  }
  const text = html.replace(HTML_TAG_PATTERN, '');
  return text ? [{ type: 'text', value: decodeHtmlEntities(text) }] : [];
};

const toInlineNode = (token: Token, softBreak: string): InlineNode[] => {
  if (isCustomToken<InlineMathToken>(token, INLINE_MATH_EXTENSION_NAME)) {
    return [{ type: 'inlineMath', value: token.text }];
  }
  if (isCustomToken<FootnoteReferenceToken>(token, FOOTNOTE_REFERENCE_EXTENSION_NAME)) {
    return [{ type: 'footnoteReference', id: token.id }];
  }
  const marked = token as MarkedToken;
  switch (marked.type) {
    case 'text':
      return marked.tokens?.length
        ? transformInline(marked.tokens, softBreak)
        : [toText(marked.text, softBreak)];
    case 'escape':
      return [toText(marked.text, softBreak)];
    case 'strong':
      return [{ type: 'strong', children: transformInline(marked.tokens, softBreak) }];
    case 'em':
      return [{ type: 'emphasis', children: transformInline(marked.tokens, softBreak) }];
    case 'del':
      return [{ type: 'delete', children: transformInline(marked.tokens, softBreak) }];
    case 'codespan':
      return [{ type: 'inlineCode', value: marked.text }];
    case 'br':
      return [{ type: 'break' }];
    case 'link':
      return [
        {
          type: 'link',
          url: isSafeUrl(marked.href) ? marked.href : '',
          title: marked.title ?? null,
          children: transformInline(marked.tokens, softBreak),
        },
      ];
    case 'image':
      return [
        {
          type: 'image',
          url: isSafeUrl(marked.href) ? marked.href : '',
          alt: decodeHtmlEntities(marked.text),
          title: marked.title ?? null,
        },
      ];
    case 'html':
      return toInlineHtml(marked.text);
    case 'checkbox':
      return [];
    default:
      return 'text' in marked && typeof marked.text === 'string'
        ? [toText(marked.text, softBreak)]
        : [];
  }
};

export const transformInline = (tokens: Token[] | undefined, softBreak: string): InlineNode[] =>
  mergeAdjacentText((tokens ?? []).flatMap((token) => toInlineNode(token, softBreak)));
