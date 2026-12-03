import type { ReactNode } from 'react';

import type {
  BlockNode,
  BlockType,
  Direction,
  ImageNode,
  InlineMathNode,
  InlineNode,
  LinkNode,
} from '@/core';
import type { MarkdownStyles } from '@/renderer/typescript/styles.types';
import type { MarkdownTheme } from '@/renderer/typescript/theme.types';

export interface RendererHelpers {
  theme: MarkdownTheme;
  styles: MarkdownStyles;
  direction: Direction;
  renderDefault: () => ReactNode;
  renderBlocks: (nodes: BlockNode[]) => ReactNode;
  renderInline: (nodes: InlineNode[]) => ReactNode;
}

export type BlockRendererProps<Type extends BlockType> = RendererHelpers & {
  node: Extract<BlockNode, { type: Type }>;
};

export type BlockRenderer<Type extends BlockType> = (props: BlockRendererProps<Type>) => ReactNode;

export interface InlineRendererProps<Node extends InlineNode> {
  node: Node;
  theme: MarkdownTheme;
  styles: MarkdownStyles;
  renderDefault: () => ReactNode;
  renderInline: (nodes: InlineNode[]) => ReactNode;
}

export type MarkdownRenderers = {
  [Type in BlockType]?: BlockRenderer<Type>;
} & {
  link?: (props: InlineRendererProps<LinkNode>) => ReactNode;
  inlineImage?: (props: InlineRendererProps<ImageNode>) => ReactNode;
  inlineMath?: (props: InlineRendererProps<InlineMathNode>) => ReactNode;
};
