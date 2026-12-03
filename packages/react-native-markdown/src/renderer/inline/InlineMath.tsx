import { Text } from 'react-native';

import { convertLatex, type InlineMathNode } from '@/core';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { useNodeRenderers } from '@/renderer/hooks/useNodeRenderers';

interface InlineMathProps {
  node: InlineMathNode;
}

export const InlineMath = ({ node }: InlineMathProps) => {
  const { styles, theme, renderers } = useMarkdownContext();
  const { Inline } = useNodeRenderers();
  const renderDefault = () => <Text style={styles.inlineMath}>{convertLatex(node.value)}</Text>;
  return renderers.inlineMath
    ? renderers.inlineMath({
        node,
        theme,
        styles,
        renderDefault,
        renderInline: (nodes) => <Inline nodes={nodes} />,
      })
    : renderDefault();
};
