import type { MarkdownTheme } from '@phytech/react-native-markdown';
import { StyleSheet, Text, View } from 'react-native';

import { SegmentedControl } from '~/components/segmentedControl/SegmentedControl';
import { useThemedStyles } from '~/hooks/useThemedStyles';
import type { SelectOption } from '~/typescript/demo.types';

interface SettingGroupProps<Value extends string> {
  label: string;
  options: readonly SelectOption<Value>[];
  value: Value;
  onChange: (value: Value) => void;
  theme: MarkdownTheme;
}

const createStyles = ({ colors, spacing, typography }: MarkdownTheme) =>
  StyleSheet.create({
    group: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    label: {
      fontSize: typography.smallFontSize,
      color: colors.textMuted,
    },
  });

export const SettingGroup = <Value extends string>({
  label,
  options,
  value,
  onChange,
  theme,
}: SettingGroupProps<Value>) => {
  const styles = useThemedStyles(createStyles, theme);
  return (
    <View style={styles.group}>
      <Text style={styles.label}>{label}</Text>
      <SegmentedControl options={options} value={value} onChange={onChange} theme={theme} />
    </View>
  );
};
