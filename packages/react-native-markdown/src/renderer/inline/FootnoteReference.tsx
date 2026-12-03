import { useContext } from 'react';
import { Text } from 'react-native';

import type { FootnoteReferenceNode } from '@/core';
import { FOOTNOTE_ANCHOR_PREFIX } from '@/renderer/constants/renderer.constants';
import { FootnotesContext } from '@/renderer/context/markdown.context';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { formatFootnoteReference } from '@/renderer/utils/footnotes.utils';
import { openAnchor } from '@/renderer/utils/link.utils';

interface FootnoteReferenceProps {
  node: FootnoteReferenceNode;
}

export const FootnoteReference = ({ node }: FootnoteReferenceProps) => {
  const { styles, callbacks } = useMarkdownContext();
  const numbers = useContext(FootnotesContext);
  return (
    <Text
      accessibilityRole="link"
      onPress={() => openAnchor(`${FOOTNOTE_ANCHOR_PREFIX}${node.id}`, callbacks.onAnchorPress)}
      style={styles.footnoteReference}
    >
      {formatFootnoteReference(numbers.get(node.id), node.id)}
    </Text>
  );
};
