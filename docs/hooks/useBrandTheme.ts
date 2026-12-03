'use client';

import { BRAND_DARK_THEME, BRAND_LIGHT_THEME } from '@/constants/brandTheme.constants';
import { useSiteColorScheme } from '@/hooks/useSiteColorScheme';

export const useBrandTheme = () =>
  useSiteColorScheme() === 'dark' ? BRAND_DARK_THEME : BRAND_LIGHT_THEME;
