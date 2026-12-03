import type { ColorSchemePreference, ComponentActionEvent } from '@phytech/react-native-markdown';
import { DARK_THEME, LIGHT_THEME } from '@phytech/react-native-markdown';
import * as Clipboard from 'expo-clipboard';
import { useCallback, useState } from 'react';
import { useColorScheme } from 'react-native';

import { DEMOS } from '~/constants/demos.constants';
import { useStreamingText } from '~/hooks/useStreamingText';
import type { CodeThemeId, DemoId } from '~/typescript/demo.types';
import { getCodeThemes } from '~/utils/codeThemes.utils';
import {
  getInitialCodeTheme,
  getInitialDemoId,
  getInitialScheme,
} from '~/utils/initialState.utils';
import { toggleTask } from '~/utils/markdown.utils';

const INITIAL_SOURCES = Object.fromEntries(DEMOS.map((demo) => [demo.id, demo.markdown])) as Record<
  DemoId,
  string
>;

const formatAction = ({ component, action, payload }: ComponentActionEvent) =>
  `${component} → ${action} ${JSON.stringify(payload)}`;

export type Playground = ReturnType<typeof usePlayground>;

export const usePlayground = () => {
  const [demoId, setDemoId] = useState<DemoId>(getInitialDemoId);
  const [scheme, setScheme] = useState<ColorSchemePreference>(getInitialScheme);
  const [sources, setSources] = useState(INITIAL_SOURCES);
  const [lastAction, setLastAction] = useState<string | null>(null);
  const [codeThemeId, setCodeThemeId] = useState<CodeThemeId>(getInitialCodeTheme);
  const systemScheme = useColorScheme();

  const demo = DEMOS.find((item) => item.id === demoId) ?? DEMOS[0];
  const isDark = scheme === 'dark' || (scheme === 'auto' && systemScheme === 'dark');
  const stream = useStreamingText(sources[demoId], Boolean(demo?.isStreaming));

  const onTaskToggle = useCallback(
    (taskIndex: number, checked: boolean) =>
      setSources((current) => ({
        ...current,
        [demoId]: toggleTask(current[demoId], taskIndex, checked),
      })),
    [demoId],
  );
  const onCodeCopy = useCallback((code: string) => {
    Clipboard.setStringAsync(code).catch(() => undefined);
  }, []);
  const onComponentAction = useCallback(
    (event: ComponentActionEvent) => setLastAction(formatAction(event)),
    [],
  );

  return {
    demoId,
    setDemoId,
    scheme,
    setScheme,
    codeThemeId,
    setCodeThemeId,
    codeThemes: getCodeThemes(codeThemeId),
    theme: isDark ? DARK_THEME : LIGHT_THEME,
    markdown: stream.text,
    isStreamingDemo: Boolean(demo?.isStreaming),
    isStreaming: stream.isStreaming,
    restartStream: stream.restart,
    lastAction,
    onTaskToggle,
    onCodeCopy,
    onComponentAction,
  };
};
