import type { MarkdownTheme } from '@phytech/react-native-markdown';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useThemedStyles } from '~/hooks/useThemedStyles';
import type { SelectOption } from '~/typescript/demo.types';

interface SegmentedControlProps<Value extends string> {
  options: readonly SelectOption<Value>[];
  value: Value;
  onChange: (value: Value) => void;
  theme: MarkdownTheme;
}

const createStyles = ({ colors, spacing, radii, typography }: MarkdownTheme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      padding: spacing.xxs,
      gap: spacing.xxs,
      borderRadius: radii.md,
      backgroundColor: colors.surfaceStrong,
    },
    option: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderRadius: radii.sm,
      outlineWidth: 0,
    },
    selectedOption: {
      backgroundColor: colors.background,
    },
    label: {
      fontSize: typography.smallFontSize,
      color: colors.textMuted,
    },
    selectedLabel: {
      color: colors.heading,
      fontWeight: typography.strongWeight,
    },
  });

export const SegmentedControl = <Value extends string>({
  options,
  value,
  onChange,
  theme,
}: SegmentedControlProps<Value>) => {
  const styles = useThemedStyles(createStyles, theme);
  return (
    <View accessibilityRole="radiogroup" style={styles.container}>
      {options.map((option) => {
        const isSelected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
            onPress={() => onChange(option.value)}
            style={[styles.option, isSelected && styles.selectedOption]}
          >
            <Text style={[styles.label, isSelected && styles.selectedLabel]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
};
