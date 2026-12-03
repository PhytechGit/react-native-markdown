import { BlockList } from '@/renderer/blocks/BlockList';
import { InlineNodes } from '@/renderer/inline/InlineNodes';
import type { NodeRenderers } from '@/renderer/typescript/nodeRenderers.types';

export const NODE_RENDERERS: NodeRenderers = {
  Blocks: BlockList,
  Inline: InlineNodes,
};
