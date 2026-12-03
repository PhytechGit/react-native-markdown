import type { MarkdownTheme } from '@phytech/react-native-markdown';
import { StyleSheet, Text, View } from 'react-native';

import { SettingGroup } from '~/components/settingGroup/SettingGroup';
import { TabBar } from '~/components/tabBar/TabBar';
import {
  CODE_THEME_OPTIONS,
  CONTENT_MAX_WIDTH,
  DEMOS,
  LABELS,
  SCHEME_OPTIONS,
} from '~/constants/demos.constants';
import type { Playground } from '~/hooks/usePlayground';
import { useThemedStyles } from '~/hooks/useThemedStyles';

interface PlaygroundHeaderProps {
  playground: Playground;
}

const DEMO_TABS = DEMOS.map((demo) => ({ value: demo.id, label: demo.title }));

const createStyles = ({ colors, spacing, typography }: MarkdownTheme) =>
  StyleSheet.create({
    header: {
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.border,
      backgroundColor: colors.background,
    },
    inner: {
      width: '100%',
      maxWidth: CONTENT_MAX_WIDTH,
      alignSelf: 'center',
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.lg,
      gap: spacing.md,
    },
    titles: {
      gap: spacing.xxs,
    },
    title: {
      fontSize: typography.headingSizes[2],
      fontWeight: typography.headingWeight,
      color: colors.heading,
    },
    subtitle: {
      fontFamily: typography.monoFontFamily,
      fontSize: typography.smallFontSize,
      color: colors.textMuted,
    },
    settings: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.lg,
    },
  });

export const PlaygroundHeader = ({ playground }: PlaygroundHeaderProps) => {
  const { theme } = playground;
  const styles = useThemedStyles(createStyles, theme);
  return (
    <View style={styles.header}>
      <View style={styles.inner}>
        <View style={styles.titles}>
          <Text style={styles.title}>{LABELS.appTitle}</Text>
          <Text style={styles.subtitle}>{LABELS.appSubtitle}</Text>
        </View>
        <View style={styles.settings}>
          <SettingGroup
            label={LABELS.appearance}
            options={SCHEME_OPTIONS}
            value={playground.scheme}
            onChange={playground.setScheme}
            theme={theme}
          />
          <SettingGroup
            label={LABELS.codeTheme}
            options={CODE_THEME_OPTIONS}
            value={playground.codeThemeId}
            onChange={playground.setCodeThemeId}
            theme={theme}
          />
        </View>
        <TabBar
          tabs={DEMO_TABS}
          value={playground.demoId}
          onChange={playground.setDemoId}
          theme={theme}
        />
      </View>
    </View>
  );
};
