import { useMemo } from 'react';

import type { TableNode } from '@/core';
import type { MarkdownTheme } from '@/renderer/typescript/theme.types';
import { estimateColumnWidths, fitColumnWidths } from '@/renderer/utils/table.utils';

export const useColumnWidths = (node: TableNode, theme: MarkdownTheme, containerWidth: number) => {
  const estimated = useMemo(() => estimateColumnWidths(node, theme), [node, theme]);
  return useMemo(() => fitColumnWidths(estimated, containerWidth), [estimated, containerWidth]);
};
