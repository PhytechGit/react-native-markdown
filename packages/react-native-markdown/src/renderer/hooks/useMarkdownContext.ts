import { useContext } from 'react';

import { MarkdownRenderContext } from '@/renderer/context/markdown.context';
import type { MarkdownContextValue } from '@/renderer/typescript/config.types';

export const useMarkdownContext = (): MarkdownContextValue => {
  const context = useContext(MarkdownRenderContext);
  if (!context) {
    throw new Error('Markdown blocks must be rendered inside <Markdown>.');
  }
  return context;
};
