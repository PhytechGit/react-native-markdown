import type { BlockNode } from '@/core';

export const limitBlocks = (blocks: BlockNode[], maxBlocks: number | undefined) => {
  if (maxBlocks === undefined || blocks.length <= maxBlocks) {
    return { blocks, isTruncated: false };
  }
  return { blocks: blocks.slice(0, Math.max(maxBlocks, 0)), isTruncated: true };
};
