import {
  type ComponentInput,
  type ComponentRenderProps,
  defineComponent,
  type MarkdownTheme,
} from '@phytech/react-native-markdown';
import { StyleSheet, Text, View } from 'react-native';

import {
  CALLOUT_BORDER_WIDTH,
  CALLOUT_TONE_COLORS,
  CALLOUT_TONES,
} from '~/constants/demos.constants';
import { useThemedStyles } from '~/hooks/useThemedStyles';
import type { CalloutProps, CalloutTone } from '~/typescript/demo.types';

const isTone = (value: string | undefined): value is CalloutTone =>
  CALLOUT_TONES.includes(value as CalloutTone);

const parseCalloutProps = ({ attributes }: ComponentInput): CalloutProps => ({
  tone: isTone(attributes.tone) ? attributes.tone : 'info',
  title: attributes.title ?? null,
});

const createStyles = ({ colors, spacing, radii, typography }: MarkdownTheme) =>
  StyleSheet.create({
    card: {
      padding: spacing.md,
      gap: spacing.xs,
      borderRadius: radii.md,
      borderStartWidth: CALLOUT_BORDER_WIDTH,
      backgroundColor: colors.surface,
    },
    title: {
      fontSize: typography.fontSize,
      fontWeight: typography.strongWeight,
      color: colors.heading,
    },
  });

const CalloutView = ({ props, theme, children }: ComponentRenderProps<CalloutProps>) => {
  const styles = useThemedStyles(createStyles, theme);
  return (
    <View style={[styles.card, { borderStartColor: CALLOUT_TONE_COLORS[props.tone] }]}>
      {props.title ? <Text style={styles.title}>{props.title}</Text> : null}
      {children}
    </View>
  );
};

export const calloutComponent = defineComponent<CalloutProps>({
  parse: parseCalloutProps,
  render: CalloutView,
});
