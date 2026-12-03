import type { MarkdownTheme } from '@phytech/react-native-markdown';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { TAB_INDICATOR_HEIGHT } from '~/constants/demos.constants';
import { useThemedStyles } from '~/hooks/useThemedStyles';
import type { SelectOption } from '~/typescript/demo.types';

interface TabBarProps<Value extends string> {
  tabs: readonly SelectOption<Value>[];
  value: Value;
  onChange: (value: Value) => void;
  theme: MarkdownTheme;
}

const createStyles = ({ colors, spacing, typography }: MarkdownTheme) =>
  StyleSheet.create({
    tabs: {
      flexDirection: 'row',
      gap: spacing.lg,
    },
    tab: {
      paddingTop: spacing.sm,
      gap: spacing.sm,
      outlineWidth: 0,
    },
    label: {
      fontSize: typography.fontSize - 1,
      color: colors.textMuted,
    },
    selectedLabel: {
      color: colors.heading,
      fontWeight: typography.strongWeight,
    },
    indicator: {
      height: TAB_INDICATOR_HEIGHT,
      borderRadius: TAB_INDICATOR_HEIGHT,
    },
    selectedIndicator: {
      backgroundColor: colors.accent,
    },
  });

export const TabBar = <Value extends string>({
  tabs,
  value,
  onChange,
  theme,
}: TabBarProps<Value>) => {
  const styles = useThemedStyles(createStyles, theme);
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View accessibilityRole="tablist" style={styles.tabs}>
        {tabs.map((tab) => {
          const isSelected = tab.value === value;
          return (
            <Pressable
              key={tab.value}
              accessibilityRole="tab"
              accessibilityState={{ selected: isSelected }}
              onPress={() => onChange(tab.value)}
              style={styles.tab}
            >
              <Text style={[styles.label, isSelected && styles.selectedLabel]}>{tab.label}</Text>
              <View style={[styles.indicator, isSelected && styles.selectedIndicator]} />
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
};
