'use client';

import type { ColorSchemePreference, DirectionMode } from '@phytech/react-native-markdown';
import { useCallback, useState } from 'react';

import { useSiteColorScheme } from '@/hooks/useSiteColorScheme';
import { CODE_THEME_OPTIONS, DEMOS } from '~/constants/demos.constants';
import { useStreamingText } from '~/hooks/useStreamingText';
import type { CodeThemeId, DemoId } from '~/typescript/demo.types';

const DEFAULT_DEMO = DEMOS[0];

const findDemo = (id: DemoId) => DEMOS.find((demo) => demo.id === id) ?? DEFAULT_DEMO;

export const usePlaygroundState = (sharedSource: string | null) => {
  const [demoId, setDemoIdState] = useState<DemoId>(DEFAULT_DEMO?.id ?? 'overview');
  const [source, setSource] = useState(sharedSource ?? DEFAULT_DEMO?.markdown ?? '');
  const [schemePreference, setSchemePreference] = useState<ColorSchemePreference>('auto');
  const [direction, setDirection] = useState<DirectionMode>('auto');
  const [codeThemeId, setCodeThemeId] = useState<CodeThemeId>('github');
  const [isStreamEnabled, setIsStreamEnabled] = useState(false);
  const siteScheme = useSiteColorScheme();
  const stream = useStreamingText(source, isStreamEnabled);

  const setDemoId = useCallback((id: DemoId) => {
    setDemoIdState(id);
    setSource(findDemo(id)?.markdown ?? '');
    setIsStreamEnabled(false);
  }, []);

  const editSource = useCallback((value: string) => {
    setIsStreamEnabled(false);
    setSource(value);
  }, []);

  const startStream = useCallback(() => {
    setIsStreamEnabled(true);
    stream.restart();
  }, [stream.restart]);

  const reset = useCallback(() => setDemoId(demoId), [demoId, setDemoId]);

  return {
    demoId,
    setDemoId,
    source,
    editSource,
    schemePreference,
    setSchemePreference,
    scheme: schemePreference === 'auto' ? siteScheme : schemePreference,
    direction,
    setDirection,
    codeThemeId,
    setCodeThemeId,
    codeThemes: CODE_THEME_OPTIONS.find(({ value }) => value === codeThemeId)?.themes,
    previewText: isStreamEnabled ? stream.text : source,
    isStreaming: isStreamEnabled && stream.isStreaming,
    startStream,
    reset,
  };
};

export type PlaygroundState = ReturnType<typeof usePlaygroundState>;
