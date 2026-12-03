import { useMemo } from 'react';
import { View } from 'react-native';

import { BlockList } from '@/renderer/blocks/BlockList';
import { Footnotes } from '@/renderer/blocks/footnotes/Footnotes';
import {
  DirectionContext,
  FootnotesContext,
  MarkdownRenderContext,
  NodeRenderersContext,
} from '@/renderer/context/markdown.context';
import { useMarkdownSetup } from '@/renderer/hooks/useMarkdownSetup';
import { NODE_RENDERERS } from '@/renderer/nodeRenderers';
import type { MarkdownProps } from '@/renderer/typescript/config.types';
import { limitBlocks } from '@/renderer/utils/preview.utils';

export const Markdown = ({
  children,
  style,
  testID,
  maxBlocks,
  truncatedFooter,
  ...config
}: MarkdownProps) => {
  const { blocks, footnotes, footnoteNumbers, value, documentDirection } = useMarkdownSetup(
    children,
    config,
  );
  const preview = useMemo(() => limitBlocks(blocks, maxBlocks), [blocks, maxBlocks]);
  return (
    <MarkdownRenderContext.Provider value={value}>
      <NodeRenderersContext.Provider value={NODE_RENDERERS}>
        <DirectionContext.Provider value={documentDirection}>
          <FootnotesContext.Provider value={footnoteNumbers}>
            <View style={[value.styles.root, style]} testID={testID}>
              <BlockList nodes={preview.blocks} />
              {preview.isTruncated ? truncatedFooter : <Footnotes footnotes={footnotes} />}
            </View>
          </FootnotesContext.Provider>
        </DirectionContext.Provider>
      </NodeRenderersContext.Provider>
    </MarkdownRenderContext.Provider>
  );
};
