import { Text, View } from 'react-native';

import type { AlertNode } from '@/core';
import { DirectionContext } from '@/renderer/context/markdown.context';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { useNodeRenderers } from '@/renderer/hooks/useNodeRenderers';
import { LAYOUT_DIRECTION_STYLES } from '@/renderer/styles/direction.styles';
import type { DirectionalBlockProps } from '@/renderer/typescript/blocks.types';

export const Alert = ({ node, direction }: DirectionalBlockProps<AlertNode>) => {
  const { styles, theme, labels, textProps } = useMarkdownContext();
  const { Blocks } = useNodeRenderers();
  const color = theme.colors.alerts[node.kind];
  return (
    <DirectionContext.Provider value={direction}>
      <View accessibilityRole="summary" style={[styles.alert, LAYOUT_DIRECTION_STYLES[direction]]}>
        <View style={[styles.alertBar, { backgroundColor: color }]} />
        <View style={styles.alertContent}>
          <Text {...textProps} style={[styles.alertTitle, { color }]}>
            {labels.alerts[node.kind]}
          </Text>
          <Blocks nodes={node.children} />
        </View>
      </View>
    </DirectionContext.Provider>
  );
};
