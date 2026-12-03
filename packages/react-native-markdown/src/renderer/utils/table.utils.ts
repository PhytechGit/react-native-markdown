import { getInlinePlainText, type InlineNode, type TableCell, type TableNode } from '@/core';
import {
  AVERAGE_CHAR_WIDTH_RATIO,
  INLINE_CODE_PADDING_CHARS,
  MONO_CHAR_WIDTH_RATIO,
  STRONG_TEXT_WIDTH_FACTOR,
} from '@/renderer/constants/renderer.constants';
import type { MarkdownTheme } from '@/renderer/typescript/theme.types';

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export const estimateTextWidth = (text: string, fontSize: number, isStrong = false) => {
  const longestLine = text
    .split('\n')
    .reduce((longest, line) => Math.max(longest, [...line].length), 0);
  return (
    longestLine * fontSize * AVERAGE_CHAR_WIDTH_RATIO * (isStrong ? STRONG_TEXT_WIDTH_FACTOR : 1)
  );
};

const collectInlineCode = (nodes: InlineNode[]): string[] =>
  nodes.flatMap((node) => {
    if (node.type === 'inlineCode') {
      return [node.value];
    }
    return 'children' in node ? collectInlineCode(node.children) : [];
  });

const withoutInlineCode = (nodes: InlineNode[]): InlineNode[] =>
  nodes
    .filter((node) => node.type !== 'inlineCode')
    .map((node) =>
      'children' in node ? { ...node, children: withoutInlineCode(node.children) } : node,
    ) as InlineNode[];

export const estimateCellWidth = (cell: TableCell, fontSize: number, isStrong = false) => {
  const code = collectInlineCode(cell.children);
  if (code.length === 0) {
    return estimateTextWidth(cell.plainText, fontSize, isStrong);
  }
  const codeChars = code.reduce(
    (sum, value) => sum + [...value].length + INLINE_CODE_PADDING_CHARS,
    0,
  );
  const textWidth = estimateTextWidth(
    getInlinePlainText(withoutInlineCode(cell.children)),
    fontSize,
    isStrong,
  );
  return textWidth + codeChars * fontSize * MONO_CHAR_WIDTH_RATIO;
};

export const estimateColumnWidths = (node: TableNode, theme: MarkdownTheme): number[] => {
  const { layout, typography } = theme;
  const fontSize = typography.fontSize - 1;
  const padding = layout.tableCellPaddingX * 2;
  return node.header.map((headerCell, column) => {
    const contentWidth = node.rows.reduce(
      (widest, row) => {
        const cell = row[column];
        return cell ? Math.max(widest, estimateCellWidth(cell, fontSize)) : widest;
      },
      estimateCellWidth(headerCell, fontSize, true),
    );
    return Math.ceil(
      clamp(contentWidth + padding, layout.tableMinColumnWidth, layout.tableMaxColumnWidth),
    );
  });
};

export const fitColumnWidths = (widths: number[], containerWidth: number): number[] => {
  const total = widths.reduce((sum, width) => sum + width, 0);
  if (total === 0 || containerWidth <= total) {
    return widths;
  }
  const scale = containerWidth / total;
  return widths.map((width) => Math.floor(width * scale));
};
