import { memo, type ReactNode } from 'react';

import type { BlockNode, Direction } from '@/core';
import { Alert } from '@/renderer/blocks/alert/Alert';
import { Blockquote } from '@/renderer/blocks/blockquote/Blockquote';
import { CodeBlock } from '@/renderer/blocks/code/CodeBlock';
import { ComponentBlock } from '@/renderer/blocks/custom/ComponentBlock';
import { Heading } from '@/renderer/blocks/heading/Heading';
import { HtmlBlock } from '@/renderer/blocks/html/HtmlBlock';
import { List } from '@/renderer/blocks/list/List';
import { ListItem } from '@/renderer/blocks/list/ListItem';
import { MathBlock } from '@/renderer/blocks/math/MathBlock';
import { Paragraph } from '@/renderer/blocks/paragraph/Paragraph';
import { Table } from '@/renderer/blocks/table/Table';
import { ThematicBreak } from '@/renderer/blocks/thematicBreak/ThematicBreak';
import { useBlockDirection } from '@/renderer/hooks/useBlockDirection';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { useNodeRenderers } from '@/renderer/hooks/useNodeRenderers';
import type { RendererHelpers } from '@/renderer/typescript/renderers.types';
import { isDeepEqual } from '@/renderer/utils/equality.utils';
import { getBlockRenderer } from '@/renderer/utils/renderers.utils';

interface BlockRendererProps {
  node: BlockNode;
}

const renderDefaultBlock = (node: BlockNode, direction: Direction): ReactNode => {
  switch (node.type) {
    case 'heading':
      return <Heading node={node} direction={direction} />;
    case 'paragraph':
      return <Paragraph node={node} direction={direction} />;
    case 'blockquote':
      return <Blockquote node={node} direction={direction} />;
    case 'list':
      return <List node={node} direction={direction} />;
    case 'listItem':
      return <ListItem node={node} direction={direction} marker={null} />;
    case 'code':
      return <CodeBlock node={node} />;
    case 'table':
      return <Table node={node} direction={direction} />;
    case 'thematicBreak':
      return <ThematicBreak />;
    case 'html':
      return <HtmlBlock node={node} direction={direction} />;
    case 'component':
      return <ComponentBlock node={node} direction={direction} />;
    case 'alert':
      return <Alert node={node} direction={direction} />;
    case 'math':
      return <MathBlock node={node} />;
    case 'footnoteDefinition':
      return null;
  }
};

const BlockRendererView = ({ node }: BlockRendererProps) => {
  const { renderers, theme, styles } = useMarkdownContext();
  const { Blocks, Inline } = useNodeRenderers();
  const direction = useBlockDirection(node.direction);
  const customRenderer = getBlockRenderer(renderers, node);
  const renderDefault = () => renderDefaultBlock(node, direction);

  if (!customRenderer) {
    return renderDefault();
  }
  const helpers: RendererHelpers = {
    theme,
    styles,
    direction,
    renderDefault,
    renderBlocks: (nodes) => <Blocks nodes={nodes} />,
    renderInline: (nodes) => <Inline nodes={nodes} />,
  };
  return customRenderer({ ...helpers, node });
};

export const BlockRenderer = memo(BlockRendererView, (previous, next) =>
  isDeepEqual(previous.node, next.node),
);
