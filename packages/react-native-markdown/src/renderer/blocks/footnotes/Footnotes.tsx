import { Text, View } from 'react-native';

import type { FootnoteDefinitionNode } from '@/core';
import { FOOTNOTE_ANCHOR_PREFIX } from '@/renderer/constants/renderer.constants';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { useNodeRenderers } from '@/renderer/hooks/useNodeRenderers';

interface FootnotesProps {
  footnotes: readonly FootnoteDefinitionNode[];
}

export const Footnotes = ({ footnotes }: FootnotesProps) => {
  const { styles, textProps } = useMarkdownContext();
  const { Blocks } = useNodeRenderers();
  if (!footnotes.length) {
    return null;
  }
  return (
    <View accessibilityRole="list" style={styles.footnotes}>
      {footnotes.map((footnote, index) => (
        <View
          key={footnote.id}
          nativeID={`${FOOTNOTE_ANCHOR_PREFIX}${footnote.id}`}
          style={styles.footnoteItem}
        >
          <Text {...textProps} style={styles.footnoteLabel}>{`${index + 1}.`}</Text>
          <View style={styles.footnoteContent}>
            <Blocks nodes={footnote.children} />
          </View>
        </View>
      ))}
    </View>
  );
};
