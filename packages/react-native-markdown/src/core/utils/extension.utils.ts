import { PARAGRAPH_BREAK } from '@/core/constants/parser.constants';

export const findBlockStart = (src: string, pattern: RegExp): number | undefined => {
  const paragraphEnd = src.indexOf(PARAGRAPH_BREAK);
  const match = pattern.exec(paragraphEnd === -1 ? src : src.slice(0, paragraphEnd));
  return match ? match.index + (match[1]?.length ?? 0) : undefined;
};
