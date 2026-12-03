import { View } from 'react-native';

import type { BlockquoteNode } from '@/core';
import { DirectionContext } from '@/renderer/context/markdown.context';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { useNodeRenderers } from '@/renderer/hooks/useNodeRenderers';
import { LAYOUT_DIRECTION_STYLES } from '@/renderer/styles/direction.styles';
import type { DirectionalBlockProps } from '@/renderer/typescript/blocks.types';

export const Blockquote = ({ node, direction }: DirectionalBlockProps<BlockquoteNode>) => {
  const { styles } = useMarkdownContext();
  const { Blocks } = useNodeRenderers();
  return (
    <DirectionContext.Provider value={direction}>
      <View style={[styles.blockquote, LAYOUT_DIRECTION_STYLES[direction]]}>
        <View style={styles.blockquoteBar} />
        <View style={styles.blockquoteContent}>
          <Blocks nodes={node.children} />
        </View>
      </View>
    </DirectionContext.Provider>
  );
};
