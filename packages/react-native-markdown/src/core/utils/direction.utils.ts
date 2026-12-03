import { LTR_CHAR_RANGES, RTL_CHAR_RANGES } from '@/core/constants/direction.constants';
import type { BlockNode, Direction, InlineNode, TableCell } from '@/core/typescript/ast.types';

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

export const detectDirection = (text: string): Direction | null => {
  for (const char of text) {
    const direction = getCharDirection(char.codePointAt(0) ?? 0);
    if (direction) {
      return direction;
    }
  }
  return null;
};

const detectInlineDirection = (nodes: readonly InlineNode[]): Direction | null => {
  for (const node of nodes) {
    const direction = getInlineNodeDirection(node);
    if (direction) {
      return direction;
    }
  }
  return null;
};

const getInlineNodeDirection = (node: InlineNode): Direction | null => {
  switch (node.type) {
    case 'text':
    case 'inlineCode':
    case 'inlineMath':
      return detectDirection(node.value);
    case 'image':
      return detectDirection(node.alt);
    case 'break':
    case 'footnoteReference':
      return null;
    default:
      return detectInlineDirection(node.children);
  }
};

const detectChildrenDirection = (children: readonly BlockNode[]): Direction | null => {
  for (const child of children) {
    if (child.type !== 'code' && child.type !== 'math' && child.direction) {
      return child.direction;
    }
  }
  return null;
};

const detectCellsDirection = (cells: readonly TableCell[]): Direction | null => {
  for (const cell of cells) {
    const direction = detectDirection(cell.plainText);
    if (direction) {
      return direction;
    }
  }
  return null;
};

export const detectBlockDirection = (node: BlockNode): Direction | null => {
  switch (node.type) {
    case 'code':
    case 'math':
      return 'ltr';
    case 'heading':
    case 'paragraph':
      return detectInlineDirection(node.children);
    case 'table':
      return detectCellsDirection(node.header) ?? detectCellsDirection(node.rows.flat());
    case 'html':
      return detectDirection(node.value);
    case 'list':
      return detectChildrenDirection(node.items);
    case 'blockquote':
    case 'alert':
    case 'footnoteDefinition':
    case 'listItem':
    case 'component':
      return detectChildrenDirection(node.children);
    default:
      return null;
  }
};
