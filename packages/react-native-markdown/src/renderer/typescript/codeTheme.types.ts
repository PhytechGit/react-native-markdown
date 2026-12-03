import type { TextStyle } from 'react-native';

import type { StyledHighlightKind } from '@/core';

export interface CodeTokenStyle {
  color: string;
  fontStyle?: TextStyle['fontStyle'];
  fontWeight?: TextStyle['fontWeight'];
}

export interface CodeTheme {
  name: string;
  background: string;
  foreground: string;
  muted: string;
  tokens: Record<StyledHighlightKind, CodeTokenStyle>;
}

export type CodeTokenStyles = Record<StyledHighlightKind, TextStyle>;
