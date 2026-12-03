import { Text } from 'react-native';

import type { HeadingNode } from '@/core';
import { HEADING_STYLE_KEYS } from '@/renderer/constants/styles.constants';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { InlineNodes } from '@/renderer/inline/InlineNodes';
import { LAYOUT_DIRECTION_STYLES, TEXT_DIRECTION_STYLES } from '@/renderer/styles/direction.styles';
import type { DirectionalBlockProps } from '@/renderer/typescript/blocks.types';

export const Heading = ({ node, direction }: DirectionalBlockProps<HeadingNode>) => {
  const { styles, textProps } = useMarkdownContext();
  return (
    <Text
      accessibilityRole="header"
      nativeID={node.slug}
      {...textProps}
      style={[
        styles[HEADING_STYLE_KEYS[node.depth]],
        LAYOUT_DIRECTION_STYLES[direction],
        TEXT_DIRECTION_STYLES[direction],
      ]}
    >
      <InlineNodes nodes={node.children} />
    </Text>
  );
};
