import type { CodeTheme, ColorScheme } from '@phytech/react-native-markdown';

import { CODE_THEME_OPTIONS } from '~/constants/demos.constants';
import type { CodeThemeId } from '~/typescript/demo.types';

export const getCodeThemes = (id: CodeThemeId): Record<ColorScheme, CodeTheme> | undefined =>
  (CODE_THEME_OPTIONS.find((option) => option.value === id) ?? CODE_THEME_OPTIONS[0])?.themes;
