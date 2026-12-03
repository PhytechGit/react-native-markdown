import { ScrollView, Text, View } from 'react-native';

import { convertLatex, type MathNode } from '@/core';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { LAYOUT_DIRECTION_STYLES } from '@/renderer/styles/direction.styles';

interface MathBlockProps {
  node: MathNode;
}

export const MathBlock = ({ node }: MathBlockProps) => {
  const { styles, textProps } = useMarkdownContext();
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={LAYOUT_DIRECTION_STYLES.ltr}
    >
      <View style={styles.mathBlock}>
        <Text accessibilityLabel={node.value} {...textProps} style={styles.mathBlockText}>
          {convertLatex(node.value)}
        </Text>
      </View>
    </ScrollView>
  );
};
