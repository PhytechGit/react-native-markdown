import type { BlockNode } from '@/core';
import { BlockRenderer } from '@/renderer/blocks/BlockRenderer';

interface BlockListProps {
  nodes: BlockNode[];
}

export const BlockList = ({ nodes }: BlockListProps) =>
  nodes.map((node) => <BlockRenderer key={node.key} node={node} />);
