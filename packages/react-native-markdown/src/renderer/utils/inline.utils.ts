import type { ImageNode, InlineNode } from '@/core';

export type InlineSegment =
  | { kind: 'text'; key: string; nodes: InlineNode[] }
  | { kind: 'image'; key: string; node: ImageNode };

const isBlankText = (node: InlineNode) => node.type === 'text' && node.value.trim() === '';

export const splitInlineByImages = (nodes: InlineNode[]): InlineSegment[] => {
  const segments: InlineSegment[] = [];
  let buffer: InlineNode[] = [];
  const flush = () => {
    if (buffer.some((node) => !isBlankText(node))) {
      segments.push({ kind: 'text', key: `text-${segments.length}`, nodes: buffer });
    }
    buffer = [];
  };
  for (const node of nodes) {
    if (node.type === 'image') {
      flush();
      segments.push({ kind: 'image', key: `image-${segments.length}`, node });
    } else {
      buffer.push(node);
    }
  }
  flush();
  return segments;
};

export const hasImages = (nodes: InlineNode[]) => nodes.some((node) => node.type === 'image');
