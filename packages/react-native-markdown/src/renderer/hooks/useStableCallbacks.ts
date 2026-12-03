import { useInsertionEffect, useMemo, useRef } from 'react';

import type { MarkdownCallbacks } from '@/renderer/typescript/config.types';
import { createStableCallbacks, getProvidedCallbackKeys } from '@/renderer/utils/callbacks.utils';

export const useStableCallbacks = (callbacks: MarkdownCallbacks): MarkdownCallbacks => {
  const latest = useRef(callbacks);
  useInsertionEffect(() => {
    latest.current = callbacks;
  });
  const providedKeys = getProvidedCallbackKeys(callbacks);
  return useMemo(() => createStableCallbacks(latest, providedKeys), [providedKeys]);
};
