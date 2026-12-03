import { I18nManager } from 'react-native';

import type { Direction } from '@/core';
import type { DirectionMode } from '@/renderer/typescript/config.types';

export const getFallbackDirection = (): Direction => (I18nManager.isRTL ? 'rtl' : 'ltr');

export const resolveDirection = (
  mode: DirectionMode,
  detected: Direction | null,
  inherited: Direction,
): Direction => (mode === 'auto' ? (detected ?? inherited) : mode);
