import { Text } from 'react-native';

import { getInlinePlainText, type LinkNode } from '@/core';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { useNodeRenderers } from '@/renderer/hooks/useNodeRenderers';
import { openLink } from '@/renderer/utils/link.utils';

interface InlineLinkProps {
  node: LinkNode;
}

export const InlineLink = ({ node }: InlineLinkProps) => {
  const { styles, theme, renderers, callbacks } = useMarkdownContext();
  const { onLinkLongPress } = callbacks;
  const { Inline } = useNodeRenderers();
  const info = { title: node.title, text: getInlinePlainText(node.children) };

  const onPress = () => openLink(node.url, info, callbacks);
  const onLongPress = onLinkLongPress ? () => onLinkLongPress(node.url, info) : undefined;

  const renderDefault = () => (
    <Text
      style={styles.link}
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole="link"
      accessibilityHint={node.title ?? undefined}
    >
      <Inline nodes={node.children} />
    </Text>
  );

  return renderers.link
    ? renderers.link({
        node,
        theme,
        styles,
        renderDefault,
        renderInline: (nodes) => <Inline nodes={nodes} />,
      })
    : renderDefault();
};
