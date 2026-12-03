import {
  type ComponentInput,
  type ComponentRenderProps,
  defineComponent,
  type MarkdownTheme,
} from '@phytech/react-native-markdown';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CHART_HEIGHT } from '~/constants/demos.constants';
import { useThemedStyles } from '~/hooks/useThemedStyles';
import type { BarChartProps, ChartPoint } from '~/typescript/demo.types';

const isChartPoint = (value: unknown): value is ChartPoint =>
  typeof value === 'object' &&
  value !== null &&
  typeof (value as ChartPoint).label === 'string' &&
  typeof (value as ChartPoint).value === 'number';

const readProps = (input: ComponentInput): Record<string, unknown> => {
  if (input.source === 'fence') {
    return JSON.parse(input.content) as Record<string, unknown>;
  }
  const data = input.attributes.data;
  return { ...input.attributes, data: data ? JSON.parse(data) : [] };
};

export const parseBarChartProps = (input: ComponentInput): BarChartProps => {
  const raw = readProps(input);
  if (!Array.isArray(raw.data) || !raw.data.every(isChartPoint)) {
    throw new Error('chart data must be an array of { label, value }');
  }
  return {
    title: typeof raw.title === 'string' ? raw.title : null,
    unit: typeof raw.unit === 'string' ? raw.unit : '',
    data: raw.data,
  };
};

const createStyles = ({ colors, spacing, radii, typography }: MarkdownTheme) =>
  StyleSheet.create({
    card: {
      padding: spacing.lg,
      gap: spacing.md,
      borderRadius: radii.lg,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    title: {
      fontSize: typography.fontSize,
      fontWeight: typography.strongWeight,
      color: colors.heading,
    },
    plot: {
      height: CHART_HEIGHT,
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: spacing.md,
    },
    column: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: spacing.xs,
    },
    value: {
      fontSize: typography.smallFontSize,
      color: colors.textMuted,
    },
    bar: {
      alignSelf: 'stretch',
      borderTopLeftRadius: radii.sm,
      borderTopRightRadius: radii.sm,
      backgroundColor: colors.accent,
    },
    labels: {
      flexDirection: 'row',
      gap: spacing.md,
    },
    label: {
      flex: 1,
      textAlign: 'center',
      fontSize: typography.smallFontSize,
      color: colors.textMuted,
    },
  });

const getBarHeight = (value: number, max: number) =>
  max > 0 ? (value / max) * (CHART_HEIGHT - 24) : 0;

const BarChartView = ({ props, theme, onAction }: ComponentRenderProps<BarChartProps>) => {
  const styles = useThemedStyles(createStyles, theme);
  const max = Math.max(...props.data.map((point) => point.value), 0);
  return (
    <View style={styles.card}>
      {props.title ? <Text style={styles.title}>{props.title}</Text> : null}
      <View style={styles.plot}>
        {props.data.map((point) => (
          <Pressable
            key={point.label}
            style={styles.column}
            onPress={() => onAction('select', point)}
          >
            <Text style={styles.value}>
              {point.value}
              {props.unit}
            </Text>
            <View style={[styles.bar, { height: getBarHeight(point.value, max) }]} />
          </Pressable>
        ))}
      </View>
      <View style={styles.labels}>
        {props.data.map((point) => (
          <Text key={point.label} style={styles.label}>
            {point.label}
          </Text>
        ))}
      </View>
    </View>
  );
};

export const barChartComponent = defineComponent<BarChartProps>({
  parse: parseBarChartProps,
  render: BarChartView,
});
