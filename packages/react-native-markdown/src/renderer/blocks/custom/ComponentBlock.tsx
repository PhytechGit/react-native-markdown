import { View } from 'react-native';

import type { ComponentNode } from '@/core';
import { CustomComponent } from '@/renderer/blocks/custom/CustomComponent';
import { DirectionContext } from '@/renderer/context/markdown.context';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { useNodeRenderers } from '@/renderer/hooks/useNodeRenderers';
import { LAYOUT_DIRECTION_STYLES } from '@/renderer/styles/direction.styles';
import type { DirectionalBlockProps } from '@/renderer/typescript/blocks.types';
import { findComponent, toComponentInput } from '@/renderer/utils/components.utils';

export const ComponentBlock = ({ node, direction }: DirectionalBlockProps<ComponentNode>) => {
  const { components, styles } = useMarkdownContext();
  const { Blocks } = useNodeRenderers();
  const component = findComponent(components, node.name);
  const children = node.children.length ? (
    <View style={[styles.root, LAYOUT_DIRECTION_STYLES[direction]]}>
      <Blocks nodes={node.children} />
    </View>
  ) : null;

  return (
    <DirectionContext.Provider value={direction}>
      {component ? (
        <CustomComponent
          component={component}
          input={toComponentInput(node)}
          isComplete={node.isClosed}
          direction={direction}
          fallback={children}
        >
          {children}
        </CustomComponent>
      ) : (
        children
      )}
    </DirectionContext.Provider>
  );
};
