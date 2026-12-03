import type { InlineToken } from '../typescript/inline.types.ts';

const INLINE_PATTERN = /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g;

export const tokenizeInline = (text: string): InlineToken[] => {
  const tokens: InlineToken[] = [];
  let cursor = 0;
  for (const match of text.matchAll(INLINE_PATTERN)) {
    if (match.index > cursor) {
      tokens.push({ kind: 'text', text: text.slice(cursor, match.index) });
    }
    const [whole, code, label, href] = match;
    tokens.push(
      code !== undefined
        ? { kind: 'code', text: code }
        : { kind: 'link', text: label ?? '', href: href ?? '' },
    );
    cursor = match.index + whole.length;
  }
  if (cursor < text.length) {
    tokens.push({ kind: 'text', text: text.slice(cursor) });
  }
  return tokens;
};
