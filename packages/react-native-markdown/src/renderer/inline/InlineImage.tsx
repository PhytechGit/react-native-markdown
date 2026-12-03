import { Text } from 'react-native';

import type { ImageNode } from '@/core';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { useNodeRenderers } from '@/renderer/hooks/useNodeRenderers';

interface InlineImageProps {
  node: ImageNode;
}

export const InlineImage = ({ node }: InlineImageProps) => {
  const { styles, theme, renderers } = useMarkdownContext();
  const { Inline } = useNodeRenderers();
  const renderDefault = () => <Text style={styles.imageFallbackText}>{node.alt}</Text>;
  return renderers.inlineImage
    ? renderers.inlineImage({
        node,
        theme,
        styles,
        renderDefault,
        renderInline: (nodes) => <Inline nodes={nodes} />,
      })
    : renderDefault();
};
