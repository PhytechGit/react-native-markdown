import type { ColorSchemePreference, DirectionMode } from '@phytech/react-native-markdown';

import type { SelectOption } from '~/typescript/demo.types';

export const DIRECTION_OPTIONS: readonly SelectOption<DirectionMode>[] = [
  { value: 'auto', label: 'Auto' },
  { value: 'ltr', label: 'LTR' },
  { value: 'rtl', label: 'RTL' },
];

export const PLAYGROUND_SCHEME_OPTIONS: readonly SelectOption<ColorSchemePreference>[] = [
  { value: 'auto', label: 'Site' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export const PLAYGROUND_LABELS = {
  title: 'Playground',
  description: 'Edit Markdown on the left. The real library renders it on the right.',
  example: 'Example',
  scheme: 'Theme',
  direction: 'Direction',
  codeTheme: 'Code',
  stream: 'Stream it',
  reset: 'Reset',
  source: 'Markdown',
  preview: 'Preview',
  characters: 'characters',
};
