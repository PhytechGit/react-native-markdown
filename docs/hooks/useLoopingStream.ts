'use client';

import { useEffect } from 'react';

import { STREAM_LOOP_PAUSE_MS } from '@/constants/live.constants';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import type { LoopingStream } from '@/typescript/live.types';
import { useStreamingText } from '~/hooks/useStreamingText';

export const useLoopingStream = (source: string, isEnabled = true): LoopingStream => {
  const isReducedMotion = usePrefersReducedMotion();
  const isActive = isEnabled && !isReducedMotion;
  const stream = useStreamingText(source, isActive);
  const { isStreaming, restart } = stream;

  useEffect(() => {
    if (!isActive || isStreaming) {
      return undefined;
    }
    const timer = setTimeout(restart, STREAM_LOOP_PAUSE_MS);
    return () => clearTimeout(timer);
  }, [isActive, isStreaming, restart]);

  return stream;
};
