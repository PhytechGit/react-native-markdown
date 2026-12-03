import { ScrollView, Text, View } from 'react-native';

import type { CodeNode } from '@/core';
import { CodeBlockHeader } from '@/renderer/blocks/code/CodeBlockHeader';
import { CodeLines } from '@/renderer/blocks/code/CodeLines';
import { CustomComponent } from '@/renderer/blocks/custom/CustomComponent';
import { useHighlightedSegments } from '@/renderer/hooks/useHighlightedSegments';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { LAYOUT_DIRECTION_STYLES } from '@/renderer/styles/direction.styles';
import { findComponent, toFenceInput } from '@/renderer/utils/components.utils';

interface CodeBlockProps {
  node: CodeNode;
}

export const CodeBlockView = ({ node }: CodeBlockProps) => {
  const { styles, textProps, callbacks } = useMarkdownContext();
  const hasHeader = Boolean(node.lang || callbacks.onCodeCopy);
  const segments = useHighlightedSegments(node.value, node.lang);
  return (
    <View style={[styles.codeBlock, LAYOUT_DIRECTION_STYLES.ltr]}>
      {hasHeader ? <CodeBlockHeader code={node.value} language={node.lang} /> : null}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.codeBlockContent}>
          <Text {...textProps} style={styles.codeBlockText}>
            {segments ? <CodeLines segments={segments} /> : node.value}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export const CodeBlock = ({ node }: CodeBlockProps) => {
  const { components } = useMarkdownContext();
  const component = findComponent(components, node.lang);
  if (!component) {
    return <CodeBlockView node={node} />;
  }
  return (
    <CustomComponent
      component={component}
      input={toFenceInput(node)}
      isComplete={node.isClosed}
      direction="ltr"
      fallback={<CodeBlockView node={node} />}
    />
  );
};
