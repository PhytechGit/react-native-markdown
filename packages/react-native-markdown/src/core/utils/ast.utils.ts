import type {
  BlockNode,
  Direction,
  FootnoteDefinitionNode,
  InlineNode,
  MarkdownDocument,
} from '@/core/typescript/ast.types';
import type { FootnoteUsage } from '@/core/typescript/parser.types';
import { getInlinePlainText } from '@/core/utils/text.utils';

const getChildBlocks = (node: BlockNode): BlockNode[] => {
  switch (node.type) {
    case 'blockquote':
    case 'alert':
    case 'footnoteDefinition':
    case 'listItem':
    case 'component':
      return node.children;
    case 'list':
      return node.items;
    default:
      return [];
  }
};

export const walkBlocks = (blocks: readonly BlockNode[], visit: (node: BlockNode) => void) => {
  for (const block of blocks) {
    visit(block);
    walkBlocks(getChildBlocks(block), visit);
  }
};

export const collectHeadingTexts = (blocks: readonly BlockNode[]): string[] => {
  const texts: string[] = [];
  walkBlocks(blocks, (node) => {
    if (node.type === 'heading') {
      texts.push(getInlinePlainText(node.children));
    }
  });
  return texts;
};

export const countTasks = (blocks: readonly BlockNode[]): number => {
  let count = 0;
  walkBlocks(blocks, (node) => {
    if (node.type === 'listItem' && node.taskIndex !== null) {
      count += 1;
    }
  });
  return count;
};

export const getDocumentDirection = (blocks: readonly BlockNode[]): Direction | null =>
  blocks.find((block) => block.direction !== null)?.direction ?? null;

const getInlineChildren = (node: InlineNode): InlineNode[] => {
  switch (node.type) {
    case 'strong':
    case 'emphasis':
    case 'delete':
    case 'link':
      return node.children;
    default:
      return [];
  }
};

const walkInline = (nodes: readonly InlineNode[], visit: (node: InlineNode) => void) => {
  for (const node of nodes) {
    visit(node);
    walkInline(getInlineChildren(node), visit);
  }
};

const getBlockInline = (node: BlockNode): InlineNode[] => {
  switch (node.type) {
    case 'heading':
    case 'paragraph':
      return node.children;
    case 'table':
      return [...node.header, ...node.rows.flat()].flatMap((cell) => cell.children);
    default:
      return [];
  }
};

const footnoteUsageCache = new WeakMap<BlockNode, FootnoteUsage>();

const getFootnoteUsage = (root: BlockNode): FootnoteUsage => {
  const cached = footnoteUsageCache.get(root);
  if (cached) {
    return cached;
  }
  const usage: FootnoteUsage = { definitions: [], references: [] };
  walkBlocks([root], (block) => {
    if (block.type === 'footnoteDefinition') {
      usage.definitions.push(block);
    }
    walkInline(getBlockInline(block), (inline) => {
      if (inline.type === 'footnoteReference') {
        usage.references.push(inline.id);
      }
    });
  });
  footnoteUsageCache.set(root, usage);
  return usage;
};

export const collectFootnotes = (blocks: readonly BlockNode[]): FootnoteDefinitionNode[] => {
  const definitions = new Map<string, FootnoteDefinitionNode>();
  const referenced = new Set<string>();
  for (const block of blocks) {
    const usage = getFootnoteUsage(block);
    for (const definition of usage.definitions) {
      if (!definitions.has(definition.id)) {
        definitions.set(definition.id, definition);
      }
    }
    for (const id of usage.references) {
      referenced.add(id);
    }
  }
  const ordered = [...referenced, ...definitions.keys()];
  return [...new Set(ordered)].flatMap((id) => definitions.get(id) ?? []);
};

export const createDocument = (blocks: BlockNode[]): MarkdownDocument => ({
  blocks,
  footnotes: collectFootnotes(blocks),
  direction: getDocumentDirection(blocks),
});
