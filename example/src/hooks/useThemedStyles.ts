import type { MarkdownTheme } from '@phytech/react-native-markdown';
import { useMemo } from 'react';

export const useThemedStyles = <Styles>(
  factory: (theme: MarkdownTheme) => Styles,
  theme: MarkdownTheme,
) => useMemo(() => factory(theme), [factory, theme]);
