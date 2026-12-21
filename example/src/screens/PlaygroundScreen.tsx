import { Markdown, type MarkdownTheme } from '@phytech/react-native-markdown';
import { StatusBar } from 'expo-status-bar';
import { useRef } from 'react';
import {
  Pressable,
  ScrollView,
  type ScrollViewInstance,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PlaygroundHeader } from '~/components/header/PlaygroundHeader';
import { MARKDOWN_COMPONENTS } from '~/components/markdownComponents';
import { CONTENT_MAX_WIDTH, LABELS } from '~/constants/demos.constants';
import { usePlayground } from '~/hooks/usePlayground';
import { useReel } from '~/hooks/useReel';
import { useThemedStyles } from '~/hooks/useThemedStyles';

const createStyles = ({ colors, spacing, radii, typography }: MarkdownTheme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    content: {
      width: '100%',
      maxWidth: CONTENT_MAX_WIDTH,
      alignSelf: 'center',
      padding: spacing.lg,
      gap: spacing.lg,
    },
    toolbar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.md,
    },
    action: {
      flex: 1,
      fontSize: typography.smallFontSize,
      color: colors.textMuted,
    },
    restartButton: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: radii.md,
      backgroundColor: colors.surfaceStrong,
      outlineWidth: 0,
    },
    restartLabel: {
      fontSize: typography.smallFontSize,
      fontWeight: typography.strongWeight,
      color: colors.heading,
    },
  });

export const PlaygroundScreen = () => {
  const playground = usePlayground();
  const { theme } = playground;
  const styles = useThemedStyles(createStyles, theme);
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollViewInstance>(null);
  useReel(playground);
  const hasToolbar = playground.isStreamingDemo || Boolean(playground.lastAction);

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <StatusBar style={theme.colorScheme === 'dark' ? 'light' : 'dark'} />
      <PlaygroundHeader playground={playground} />
      <ScrollView
        key={playground.demoId}
        ref={scrollRef}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom }]}
        onContentSizeChange={() => {
          if (playground.isStreaming) {
            scrollRef.current?.scrollToEnd({ animated: false });
          }
        }}
      >
        {hasToolbar ? (
          <View style={styles.toolbar}>
            <Text style={styles.action}>{playground.lastAction ?? ''}</Text>
            {playground.isStreamingDemo ? (
              <Pressable
                accessibilityRole="button"
                onPress={playground.restartStream}
                style={styles.restartButton}
              >
                <Text style={styles.restartLabel}>{LABELS.restartStream}</Text>
              </Pressable>
            ) : null}
          </View>
        ) : null}
        <Markdown
          colorScheme={playground.scheme}
          codeThemes={playground.codeThemes}
          components={MARKDOWN_COMPONENTS}
          labels={LABELS}
          onTaskToggle={playground.onTaskToggle}
          onCodeCopy={playground.onCodeCopy}
          onComponentAction={playground.onComponentAction}
          selectable
          streaming={playground.isStreaming}
          streamingCaret
        >
          {playground.markdown}
        </Markdown>
      </ScrollView>
    </View>
  );
};
