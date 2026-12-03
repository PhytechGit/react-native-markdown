import { Text } from 'react-native';

import type { HtmlNode } from '@/core';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { LAYOUT_DIRECTION_STYLES, TEXT_DIRECTION_STYLES } from '@/renderer/styles/direction.styles';
import type { DirectionalBlockProps } from '@/renderer/typescript/blocks.types';

export const HtmlBlock = ({ node, direction }: DirectionalBlockProps<HtmlNode>) => {
  const { styles, textProps } = useMarkdownContext();
  return (
    <Text
      {...textProps}
      style={[
        styles.paragraph,
        LAYOUT_DIRECTION_STYLES[direction],
        TEXT_DIRECTION_STYLES[direction],
      ]}
    >
      {node.value}
    </Text>
  );
};
