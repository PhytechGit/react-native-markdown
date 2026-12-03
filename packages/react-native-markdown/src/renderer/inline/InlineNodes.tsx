import { memo, type ReactNode } from 'react';
import { Text } from 'react-native';

import type { InlineNode } from '@/core';
import { INLINE_CODE_PADDING } from '@/renderer/constants/styles.constants';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { FootnoteReference } from '@/renderer/inline/FootnoteReference';
import { InlineImage } from '@/renderer/inline/InlineImage';
import { InlineLink } from '@/renderer/inline/InlineLink';
import { InlineMath } from '@/renderer/inline/InlineMath';
import type { MarkdownStyles } from '@/renderer/typescript/styles.types';

interface InlineNodesProps {
  nodes: InlineNode[];
}

const renderInlineNode = (node: InlineNode, key: number, styles: MarkdownStyles): ReactNode => {
  switch (node.type) {
    case 'text':
      return node.value;
    case 'break':
      return '\n';
    case 'strong':
      return (
        <Text key={key} style={styles.strong}>
          <InlineNodes nodes={node.children} />
        </Text>
      );
    case 'emphasis':
      return (
        <Text key={key} style={styles.emphasis}>
          <InlineNodes nodes={node.children} />
        </Text>
      );
    case 'delete':
      return (
        <Text key={key} style={styles.delete}>
          <InlineNodes nodes={node.children} />
        </Text>
      );
    case 'inlineCode':
      return (
        <Text key={key} style={styles.inlineCode}>
          {INLINE_CODE_PADDING}
          {node.value}
          {INLINE_CODE_PADDING}
        </Text>
      );
    case 'link':
      return <InlineLink key={key} node={node} />;
    case 'image':
      return <InlineImage key={key} node={node} />;
    case 'inlineMath':
      return <InlineMath key={key} node={node} />;
    case 'footnoteReference':
      return <FootnoteReference key={key} node={node} />;
  }
};

export const InlineNodes = memo(({ nodes }: InlineNodesProps) => {
  const { styles } = useMarkdownContext();
  return nodes.map((node, index) => renderInlineNode(node, index, styles));
});
