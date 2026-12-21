import type { CodeTheme, ColorScheme, ColorSchemePreference } from '@phytech/react-native-markdown';

export type DemoId = 'overview' | 'code' | 'rtl' | 'components' | 'extras' | 'streaming';

export type CodeThemeId = 'github' | 'one' | 'dracula';

export interface CodeThemeOption {
  value: CodeThemeId;
  label: string;
  themes: Record<ColorScheme, CodeTheme>;
}

export interface Demo {
  id: DemoId;
  title: string;
  markdown: string;
  isStreaming: boolean;
}

export interface SelectOption<Value extends string> {
  value: Value;
  label: string;
}

export type SchemeOption = SelectOption<ColorSchemePreference>;

export interface ChartPoint {
  label: string;
  value: number;
}

export interface BarChartProps {
  title: string | null;
  unit: string;
  data: ChartPoint[];
}

export type CalloutTone = 'info' | 'warning' | 'success';

export interface CalloutProps {
  tone: CalloutTone;
  title: string | null;
}

export type ReelPlatform = 'web' | 'ios' | 'android';

export interface ReelStep {
  atMs: number;
  demoId: DemoId;
  schemes: Record<ReelPlatform, ColorSchemePreference>;
}
