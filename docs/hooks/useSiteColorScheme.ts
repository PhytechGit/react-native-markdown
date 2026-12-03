'use client';

import type { ColorScheme } from '@phytech/react-native-markdown';
import { useTheme } from 'next-themes';

export const useSiteColorScheme = (forced?: ColorScheme): ColorScheme => {
  const { resolvedTheme } = useTheme();
  if (forced) {
    return forced;
  }
  return resolvedTheme === 'dark' ? 'dark' : 'light';
};
