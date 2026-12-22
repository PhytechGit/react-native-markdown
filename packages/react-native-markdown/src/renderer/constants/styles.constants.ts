import { StyleSheet } from 'react-native';

import type { HeadingDepth, TableAlign } from '@/core';
import type { MarkdownStyleKey } from '@/renderer/typescript/styles.types';

export const HEADING_STYLE_KEYS: Record<HeadingDepth, MarkdownStyleKey> = {
  1: 'heading1',
  2: 'heading2',
  3: 'heading3',
  4: 'heading4',
  5: 'heading5',
  6: 'heading6',
};

export const TABLE_ALIGN_STYLES = StyleSheet.create({
  left: { textAlign: 'left' },
  center: { textAlign: 'center' },
  right: { textAlign: 'right' },
});

export const TABLE_CELL_START_STYLES = StyleSheet.create({
  start: { alignItems: 'flex-start' },
});

export const getTableAlignStyle = (align: TableAlign) =>
  align ? TABLE_ALIGN_STYLES[align] : undefined;

export const INLINE_CODE_PADDING = '\u202f';
