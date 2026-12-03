import { useContext, useMemo } from 'react';

import { MarkdownConfigContext } from '@/renderer/context/markdown.context';
import { useDeepStable } from '@/renderer/hooks/useDeepStable';
import type { MarkdownProviderProps } from '@/renderer/typescript/config.types';
import { mergeConfig } from '@/renderer/utils/config.utils';

export const MarkdownProvider = ({ children, ...config }: MarkdownProviderProps) => {
  const parent = useContext(MarkdownConfigContext);
  const stableConfig = useDeepStable(config);
  const value = useMemo(() => mergeConfig(parent, stableConfig), [parent, stableConfig]);
  return <MarkdownConfigContext.Provider value={value}>{children}</MarkdownConfigContext.Provider>;
};
