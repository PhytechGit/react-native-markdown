import type { BlockNode } from '@/core';

const withRaw = <Node extends BlockNode>(
  node: Node,
  caret: string,
  changes: Partial<Node>,
): Node => ({
  ...node,
  ...changes,
  raw: node.raw + caret,
});

const appendCaret = (node: BlockNode, caret: string): BlockNode | null => {
  switch (node.type) {
    case 'paragraph':
    case 'heading':
      return withRaw(node, caret, { children: [...node.children, { type: 'text', value: caret }] });
    case 'code':
      return withRaw(node, caret, { value: node.value + caret });
    case 'blockquote':
    case 'alert':
    case 'listItem': {
      const children = appendCaretToLast(node.children, caret);
      return children ? withRaw(node, caret, { children }) : null;
    }
    case 'list': {
      const items = appendCaretToLast(node.items, caret);
      return items ? withRaw(node, caret, { items }) : null;
    }
    default:
      return null;
  }
};

export const appendCaretToLast = <Node extends BlockNode>(
  nodes: readonly Node[],
  caret: string,
): Node[] | null => {
  const last = nodes[nodes.length - 1];
  const updated = last ? appendCaret(last, caret) : null;
  return updated ? [...nodes.slice(0, -1), updated as Node] : null;
};

export const withStreamingCaret = (blocks: BlockNode[], caret: string | null): BlockNode[] =>
  caret ? (appendCaretToLast(blocks, caret) ?? blocks) : blocks;
