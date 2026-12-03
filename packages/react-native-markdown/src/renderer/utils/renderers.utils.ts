import type { ReactNode } from 'react';

import type { BlockNode } from '@/core';
import type { MarkdownRenderers, RendererHelpers } from '@/renderer/typescript/renderers.types';

type AnyBlockRenderer = (props: RendererHelpers & { node: BlockNode }) => ReactNode;

export const getBlockRenderer = (
  renderers: MarkdownRenderers,
  node: BlockNode,
): AnyBlockRenderer | undefined =>
  // The renderer map is keyed by node.type, so the matching entry always receives its own node type.
  renderers[node.type] as AnyBlockRenderer | undefined;
