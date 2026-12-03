import { ALERT_MARKER_PATTERN } from '@/core/constants/parser.constants';
import type { AlertKind, BlockNode, InlineNode, ParagraphNode } from '@/core/typescript/ast.types';
import { detectDirection } from '@/core/utils/direction.utils';
import { getInlinePlainText } from '@/core/utils/text.utils';

export interface ExtractedAlert {
  kind: AlertKind;
  children: BlockNode[];
}

const stripMarker = (children: InlineNode[], markerLength: number): InlineNode[] => {
  const [first, ...rest] = children;
  if (first?.type !== 'text') {
    return children;
  }
  const value = first.value.slice(markerLength);
  return value ? [{ type: 'text', value }, ...rest] : rest;
};

const withoutMarker = (paragraph: ParagraphNode, markerLength: number): ParagraphNode | null => {
  const children = stripMarker(paragraph.children, markerLength);
  const text = getInlinePlainText(children);
  if (!text.trim()) {
    return null;
  }
  return { ...paragraph, children, direction: detectDirection(text) };
};

export const extractAlert = (children: BlockNode[]): ExtractedAlert | null => {
  const [first, ...rest] = children;
  if (first?.type !== 'paragraph' || first.children[0]?.type !== 'text') {
    return null;
  }
  const marker = ALERT_MARKER_PATTERN.exec(first.children[0].value);
  if (!marker?.[1]) {
    return null;
  }
  const paragraph = withoutMarker(first, marker[0].length);
  return {
    kind: marker[1].toLowerCase() as AlertKind,
    children: paragraph ? [paragraph, ...rest] : rest,
  };
};
