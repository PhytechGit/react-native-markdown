import { useContext } from 'react';

import { NodeRenderersContext } from '@/renderer/context/markdown.context';
import type { NodeRenderers } from '@/renderer/typescript/nodeRenderers.types';

export const useNodeRenderers = (): NodeRenderers => {
  const renderers = useContext(NodeRenderersContext);
  if (!renderers) {
    throw new Error('Markdown nodes must be rendered inside <Markdown>.');
  }
  return renderers;
};
