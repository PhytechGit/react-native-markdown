import {
  LTR_CHAR_RANGES,
  RTL_CHAR_RANGES,
  RTL_WORD_SHARE_LTR_BELOW,
  RTL_WORD_SHARE_RTL_ABOVE,
} from '@/core/constants/direction.constants';
import { WHITESPACE_PATTERN } from '@/core/constants/parser.constants';
import type { BlockNode, Direction, InlineNode, TableCell } from '@/core/typescript/ast.types';
import { getBlockPlainText, getInlinePlainText } from '@/core/utils/text.utils';

const isInRanges = (codePoint: number, ranges: ReadonlyArray<readonly [number, number]>) =>
  ranges.some(([start, end]) => codePoint >= start && codePoint <= end);

export const getCharDirection = (codePoint: number): Direction | null => {
  if (isInRanges(codePoint, RTL_CHAR_RANGES)) {
    return 'rtl';
  }
  if (isInRanges(codePoint, LTR_CHAR_RANGES)) {
    return 'ltr';
  }
  return null;
};

const getWordDirection = (word: string): Direction | null => {
  let direction: Direction | null = null;
  for (const char of word) {
    const charDirection = getCharDirection(char.codePointAt(0) ?? 0);
    if (charDirection === 'rtl') {
      return 'rtl';
    }
    direction ??= charDirection;
  }
  return direction;
};

const getWordDirections = (text: string): Direction[] =>
  text
    .split(WHITESPACE_PATTERN)
    .map(getWordDirection)
    .filter((direction): direction is Direction => direction !== null);

export const detectDirection = (text: string): Direction | null => {
  const directions = getWordDirections(text);
  const [first] = directions;
  if (!first) {
    return null;
  }
  const rtlShare = directions.filter((direction) => direction === 'rtl').length / directions.length;
  if (rtlShare < RTL_WORD_SHARE_LTR_BELOW) {
    return 'ltr';
  }
  if (rtlShare > RTL_WORD_SHARE_RTL_ABOVE) {
    return 'rtl';
  }
  return first;
};

const detectCellsDirection = (cells: readonly TableCell[]): Direction | null =>
  detectDirection(cells.map((cell) => cell.plainText).join(' '));

const withoutLinks = (nodes: InlineNode[]): InlineNode[] =>
  nodes
    .filter((node) => node.type !== 'link')
    .map((node) =>
      'children' in node ? { ...node, children: withoutLinks(node.children) } : node,
    );

const getUnlinkedText = (node: BlockNode): string => {
  switch (node.type) {
    case 'heading':
    case 'paragraph':
      return getInlinePlainText(withoutLinks(node.children));
    case 'blockquote':
    case 'alert':
    case 'footnoteDefinition':
    case 'listItem':
    case 'component':
      return node.children.map(getUnlinkedText).join('\n');
    case 'list':
      return node.items.map(getUnlinkedText).join('\n');
    default:
      return getBlockPlainText(node);
  }
};

// Link labels are often names in another language, so a Hebrew line that lists many
// English links would otherwise read as LTR. They only decide when nothing else does.
export const detectBlockDirection = (node: BlockNode): Direction | null => {
  switch (node.type) {
    case 'code':
    case 'math':
      return 'ltr';
    case 'thematicBreak':
      return null;
    case 'table':
      return detectCellsDirection(node.header) ?? detectCellsDirection(node.rows.flat());
    default:
      return detectDirection(getUnlinkedText(node)) ?? detectDirection(getBlockPlainText(node));
  }
};
