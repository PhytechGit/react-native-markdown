import type { ColorSchemePreference } from '@phytech/react-native-markdown';
import { Platform } from 'react-native';

import { CODE_THEME_OPTIONS, DEMOS, SCHEME_OPTIONS } from '~/constants/demos.constants';
import type { CodeThemeId, DemoId } from '~/typescript/demo.types';

const getQueryParam = (name: string): string | null =>
  Platform.OS === 'web' && typeof window !== 'undefined'
    ? new URLSearchParams(window.location.search).get(name)
    : null;

export const getInitialDemoId = (): DemoId => {
  const requested = getQueryParam('demo');
  return DEMOS.find((demo) => demo.id === requested)?.id ?? 'overview';
};

export const getInitialScheme = (): ColorSchemePreference => {
  const requested = getQueryParam('scheme');
  return SCHEME_OPTIONS.find((option) => option.value === requested)?.value ?? 'auto';
};

export const getInitialCodeTheme = (): CodeThemeId => {
  const requested = getQueryParam('code');
  return CODE_THEME_OPTIONS.find((option) => option.value === requested)?.value ?? 'github';
};
