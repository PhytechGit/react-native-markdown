import type { TextStyle } from 'react-native';

import type { AlertKind, HeadingDepth } from '@/core';
import type { CodeTheme } from '@/renderer/typescript/codeTheme.types';

export type ColorScheme = 'light' | 'dark';

export type ColorSchemePreference = ColorScheme | 'auto';

export interface MarkdownColors {
  background: string;
  text: string;
  textMuted: string;
  heading: string;
  link: string;
  accent: string;
  accentContrast: string;
  border: string;
  surface: string;
  surfaceStrong: string;
  tableStripe: string;
  codeText: string;
  inlineCodeBackground: string;
  blockquoteBorder: string;
  placeholder: string;
  alerts: Record<AlertKind, string>;
}

export interface MarkdownTypography {
  fontFamily: string | undefined;
  monoFontFamily: string;
  mathFontFamily: string;
  fontSize: number;
  smallFontSize: number;
  codeFontSize: number;
  lineHeightRatio: number;
  headingLineHeightRatio: number;
  headingSizes: Record<HeadingDepth, number>;
  regularWeight: TextStyle['fontWeight'];
  strongWeight: TextStyle['fontWeight'];
  headingWeight: TextStyle['fontWeight'];
}

export interface MarkdownSpacing {
  xxs: number;
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
}

export interface MarkdownRadii {
  sm: number;
  md: number;
  lg: number;
}

export interface MarkdownLayout {
  blockSpacing: number;
  listItemSpacing: number;
  listMarkerWidth: number;
  blockquoteBorderWidth: number;
  checkboxSize: number;
  tableMinColumnWidth: number;
  tableMaxColumnWidth: number;
  tableCellPaddingX: number;
  tableCellPaddingY: number;
  imagePlaceholderHeight: number;
  componentPlaceholderHeight: number;
}

export interface MarkdownTheme {
  colorScheme: ColorScheme;
  colors: MarkdownColors;
  typography: MarkdownTypography;
  spacing: MarkdownSpacing;
  radii: MarkdownRadii;
  layout: MarkdownLayout;
  code: CodeTheme;
}

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends readonly unknown[]
    ? T[K]
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

export type MarkdownThemeOverride = DeepPartial<MarkdownTheme>;
