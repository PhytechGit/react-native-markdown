import type { Direction } from '@/core';

export interface DirectionalBlockProps<Node> {
  node: Node;
  direction: Direction;
}
