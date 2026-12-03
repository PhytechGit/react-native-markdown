import { Platform } from 'react-native';

import { GITHUB_DARK, GITHUB_LIGHT } from '@/renderer/constants/codeThemes.constants';
import type {
  MarkdownColors,
  MarkdownLayout,
  MarkdownRadii,
  MarkdownSpacing,
  MarkdownTheme,
  MarkdownTypography,
} from '@/renderer/typescript/theme.types';

export const LIGHT_COLORS: MarkdownColors = {
  background: '#FFFFFF',
  text: '#27272A',
  textMuted: '#71717A',
  heading: '#18181B',
  link: '#2563EB',
  accent: '#2563EB',
  accentContrast: '#FFFFFF',
  border: '#E4E4E7',
  surface: '#F7F7F8',
  surfaceStrong: '#F0F0F2',
  tableStripe: '#FAFAFB',
  codeText: '#27272A',
  inlineCodeBackground: '#F0F0F2',
  blockquoteBorder: '#D4D4D8',
  placeholder: '#EDEDEF',
  alerts: {
    note: '#0969DA',
    tip: '#1A7F37',
    important: '#8250DF',
    warning: '#9A6700',
    caution: '#CF222E',
  },
};

export const DARK_COLORS: MarkdownColors = {
  background: '#0E0E10',
  text: '#E4E4E7',
  textMuted: '#A1A1AA',
  heading: '#FAFAFA',
  link: '#60A5FA',
  accent: '#60A5FA',
  accentContrast: '#0B0B0C',
  border: '#2E2E33',
  surface: '#18181B',
  surfaceStrong: '#202024',
  tableStripe: '#141416',
  codeText: '#E4E4E7',
  inlineCodeBackground: '#26262B',
  blockquoteBorder: '#3F3F46',
  placeholder: '#26262B',
  alerts: {
    note: '#4493F8',
    tip: '#3FB950',
    important: '#AB7DF8',
    warning: '#D29922',
    caution: '#F85149',
  },
};

export const MONO_FONT_FAMILY =
  Platform.select({
    ios: 'Menlo',
    android: 'monospace',
    default: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
  }) ?? 'monospace';

export const MATH_FONT_FAMILY =
  Platform.select({
    ios: 'Times New Roman',
    android: 'serif',
    default: "'Cambria Math', 'STIX Two Math', 'Latin Modern Math', 'Times New Roman', serif",
  }) ?? 'serif';

export const DEFAULT_TYPOGRAPHY: MarkdownTypography = {
  fontFamily: undefined,
  monoFontFamily: MONO_FONT_FAMILY,
  mathFontFamily: MATH_FONT_FAMILY,
  fontSize: 16,
  smallFontSize: 13,
  codeFontSize: 14,
  lineHeightRatio: 1.5,
  headingLineHeightRatio: 1.3,
  headingSizes: { 1: 26, 2: 22, 3: 19, 4: 17, 5: 16, 6: 15 },
  regularWeight: '400',
  strongWeight: '600',
  headingWeight: '600',
};

export const DEFAULT_SPACING: MarkdownSpacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const DEFAULT_RADII: MarkdownRadii = {
  sm: 4,
  md: 8,
  lg: 12,
};

export const DEFAULT_LAYOUT: MarkdownLayout = {
  blockSpacing: 12,
  listItemSpacing: 4,
  listMarkerWidth: 24,
  blockquoteBorderWidth: 3,
  checkboxSize: 16,
  tableMinColumnWidth: 72,
  tableMaxColumnWidth: 280,
  tableCellPaddingX: 12,
  tableCellPaddingY: 8,
  imagePlaceholderHeight: 180,
  componentPlaceholderHeight: 160,
};

export const LIGHT_THEME: MarkdownTheme = {
  colorScheme: 'light',
  colors: LIGHT_COLORS,
  typography: DEFAULT_TYPOGRAPHY,
  spacing: DEFAULT_SPACING,
  radii: DEFAULT_RADII,
  layout: DEFAULT_LAYOUT,
  code: GITHUB_LIGHT,
};

export const DARK_THEME: MarkdownTheme = {
  ...LIGHT_THEME,
  colorScheme: 'dark',
  colors: DARK_COLORS,
  code: GITHUB_DARK,
};
