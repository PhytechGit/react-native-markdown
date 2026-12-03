import { Text, View } from 'react-native';

import type { Direction, InlineNode, ParagraphNode } from '@/core';
import { MarkdownImage } from '@/renderer/blocks/image/MarkdownImage';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { InlineNodes } from '@/renderer/inline/InlineNodes';
import { LAYOUT_DIRECTION_STYLES, TEXT_DIRECTION_STYLES } from '@/renderer/styles/direction.styles';
import type { DirectionalBlockProps } from '@/renderer/typescript/blocks.types';
import type { MarkdownContextValue } from '@/renderer/typescript/config.types';
import { hasImages, splitInlineByImages } from '@/renderer/utils/inline.utils';

const renderParagraphText = (
  nodes: InlineNode[],
  direction: Direction,
  { styles, textProps }: MarkdownContextValue,
  key?: string,
) => (
  <Text
    key={key}
    {...textProps}
    style={[styles.paragraph, LAYOUT_DIRECTION_STYLES[direction], TEXT_DIRECTION_STYLES[direction]]}
  >
    <InlineNodes nodes={nodes} />
  </Text>
);

export const Paragraph = ({ node, direction }: DirectionalBlockProps<ParagraphNode>) => {
  const context = useMarkdownContext();
  if (!hasImages(node.children)) {
    return renderParagraphText(node.children, direction, context);
  }
  return (
    <View style={[context.styles.paragraphGroup, LAYOUT_DIRECTION_STYLES[direction]]}>
      {splitInlineByImages(node.children).map((segment) =>
        segment.kind === 'image' ? (
          <MarkdownImage key={segment.key} node={segment.node} />
        ) : (
          renderParagraphText(segment.nodes, direction, context, segment.key)
        ),
      )}
    </View>
  );
};
