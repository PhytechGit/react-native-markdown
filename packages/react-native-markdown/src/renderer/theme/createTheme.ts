import { DARK_THEME, LIGHT_THEME } from '@/renderer/constants/theme.constants';
import type { CodeTheme } from '@/renderer/typescript/codeTheme.types';
import type {
  ColorScheme,
  DeepPartial,
  MarkdownTheme,
  MarkdownThemeOverride,
} from '@/renderer/typescript/theme.types';

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

export const deepMerge = <T extends object>(base: T, override?: DeepPartial<T>): T => {
  if (!override) {
    return base;
  }
  const result: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const [key, value] of Object.entries(override)) {
    if (value === undefined) {
      continue;
    }
    const baseValue = result[key];
    result[key] =
      isPlainObject(baseValue) && isPlainObject(value) ? deepMerge(baseValue, value) : value;
  }
  return result as T;
};

export const createTheme = (
  override?: MarkdownThemeOverride,
  base: MarkdownTheme = LIGHT_THEME,
): MarkdownTheme => deepMerge(base, override);

export const resolveTheme = (
  colorScheme: ColorScheme,
  override: MarkdownThemeOverride | undefined,
  codeThemes: Partial<Record<ColorScheme, CodeTheme>> | undefined,
): MarkdownTheme => {
  const theme = createTheme(override, colorScheme === 'dark' ? DARK_THEME : LIGHT_THEME);
  const code = codeThemes?.[colorScheme];
  return code ? { ...theme, code } : theme;
};
