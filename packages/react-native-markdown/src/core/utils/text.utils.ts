import type { BlockNode, InlineNode, TextNode } from '@/core/typescript/ast.types';

export const getInlinePlainText = (nodes: InlineNode[]): string =>
  nodes
    .map((node) => {
      switch (node.type) {
        case 'text':
        case 'inlineCode':
        case 'inlineMath':
          return node.value;
        case 'footnoteReference':
          return '';
        case 'image':
          return node.alt;
        case 'break':
          return '\n';
        default:
          return getInlinePlainText(node.children);
      }
    })
    .join('');

export const getBlockPlainText = (node: BlockNode): string => {
  switch (node.type) {
    case 'heading':
    case 'paragraph':
      return getInlinePlainText(node.children);
    case 'blockquote':
    case 'alert':
    case 'footnoteDefinition':
    case 'listItem':
      return node.children.map(getBlockPlainText).join('\n');
    case 'list':
      return node.items.map(getBlockPlainText).join('\n');
    case 'table':
      return [...node.header, ...node.rows.flat()].map((cell) => cell.plainText).join(' ');
    case 'html':
      return node.value;
    case 'component':
      return node.children.map(getBlockPlainText).join('\n');
    default:
      return '';
  }
};

export const mergeAdjacentText = (nodes: InlineNode[]): InlineNode[] =>
  nodes.reduce<InlineNode[]>((merged, node) => {
    const previous = merged[merged.length - 1];
    if (node.type === 'text' && previous?.type === 'text') {
      merged[merged.length - 1] = { type: 'text', value: previous.value + node.value } as TextNode;
      return merged;
    }
    merged.push(node);
    return merged;
  }, []);
