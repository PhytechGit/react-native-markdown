import type { ComponentType } from 'react';

import type { BlockNode, InlineNode } from '@/core';

export interface NodeRenderers {
  Blocks: ComponentType<{ nodes: BlockNode[] }>;
  Inline: ComponentType<{ nodes: InlineNode[] }>;
}
