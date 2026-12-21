import type { ReelStep } from '~/typescript/demo.types';

export const IS_REEL = process.env.EXPO_PUBLIC_REEL === '1';

export const REEL_STEPS: readonly ReelStep[] = [
  { atMs: 0, demoId: 'overview', schemes: { web: 'light', ios: 'dark', android: 'light' } },
  { atMs: 4000, demoId: 'streaming', schemes: { web: 'light', ios: 'dark', android: 'light' } },
  { atMs: 9500, demoId: 'rtl', schemes: { web: 'light', ios: 'light', android: 'dark' } },
  { atMs: 13000, demoId: 'streaming', schemes: { web: 'dark', ios: 'light', android: 'dark' } },
];
