import type { ColorSchemeName } from 'react-native';

import { DEFAULT_LABELS, DEFAULT_STREAMING_CARET } from '@/renderer/constants/renderer.constants';
import type { MarkdownConfig, MarkdownLabels } from '@/renderer/typescript/config.types';
import type { ColorScheme, ColorSchemePreference } from '@/renderer/typescript/theme.types';

export const mergeConfig = (base: MarkdownConfig, override: MarkdownConfig): MarkdownConfig => {
  const merged: MarkdownConfig = { ...base };
  for (const [key, value] of Object.entries(override)) {
    if (value !== undefined) {
      Object.assign(merged, { [key]: value });
    }
  }
  return merged;
};

export const resolveColorScheme = (
  preference: ColorSchemePreference | undefined,
  system: ColorSchemeName | null | undefined,
): ColorScheme => {
  if (preference === 'light' || preference === 'dark') {
    return preference;
  }
  return system === 'dark' ? 'dark' : 'light';
};

export const mergeLabels = (overrides: MarkdownConfig['labels']): MarkdownLabels => ({
  ...DEFAULT_LABELS,
  ...overrides,
  alerts: { ...DEFAULT_LABELS.alerts, ...overrides?.alerts },
});

export const resolveCaret = (
  isStreaming: boolean,
  streamingCaret: MarkdownConfig['streamingCaret'],
): string | null => {
  if (!isStreaming || !streamingCaret) {
    return null;
  }
  return streamingCaret === true ? DEFAULT_STREAMING_CARET : streamingCaret;
};
