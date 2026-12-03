import { OPEN_TAG_NAME_END_PATTERN } from '@/core/constants/parser.constants';
import { scanBalanced, scanQuoted } from '@/core/utils/attributes.utils';

export interface OpenTagEnd {
  attributesEnd: number;
  end: number;
  isSelfClosing: boolean;
}

export const findOpenTagEnd = (src: string, start: number): OpenTagEnd | null => {
  let cursor = start;
  while (cursor < src.length) {
    const char = src[cursor];
    if (char === '"' || char === "'") {
      cursor = scanQuoted(src, cursor).end;
      continue;
    }
    if (char === '{') {
      cursor = scanBalanced(src, cursor).end;
      continue;
    }
    if (char === '/' && src[cursor + 1] === '>') {
      return { attributesEnd: cursor, end: cursor + 2, isSelfClosing: true };
    }
    if (char === '>') {
      return { attributesEnd: cursor, end: cursor + 1, isSelfClosing: false };
    }
    cursor += 1;
  }
  return null;
};

const createOpenTagPattern = (name: string) =>
  new RegExp(`<${name}${OPEN_TAG_NAME_END_PATTERN.source}`, 'g');

export const findClosingTag = (src: string, name: string, from: number): number | null => {
  const closingTag = `</${name}>`;
  const openTag = createOpenTagPattern(name);
  let depth = 1;
  let cursor = from;
  while (cursor < src.length) {
    const closing = src.indexOf(closingTag, cursor);
    if (closing === -1) {
      return null;
    }
    openTag.lastIndex = cursor;
    const opening = openTag.exec(src);
    if (opening && opening.index < closing) {
      const nested = findOpenTagEnd(src, opening.index + opening[0].length);
      depth += nested && !nested.isSelfClosing ? 1 : 0;
      cursor = nested ? nested.end : opening.index + opening[0].length;
      continue;
    }
    depth -= 1;
    if (depth === 0) {
      return closing;
    }
    cursor = closing + closingTag.length;
  }
  return null;
};
