import { useContext } from 'react';
import { View } from 'react-native';

import type { ListNode } from '@/core';
import { ListItem } from '@/renderer/blocks/list/ListItem';
import { DirectionContext } from '@/renderer/context/markdown.context';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { LAYOUT_DIRECTION_STYLES } from '@/renderer/styles/direction.styles';
import type { DirectionalBlockProps } from '@/renderer/typescript/blocks.types';
import { resolveDirection } from '@/renderer/utils/direction.utils';
import { getListMarker } from '@/renderer/utils/list.utils';

export const List = ({ node, direction }: DirectionalBlockProps<ListNode>) => {
  const { styles, directionMode } = useMarkdownContext();
  const inherited = useContext(DirectionContext);
  return (
    <View accessibilityRole="list" style={[styles.list, LAYOUT_DIRECTION_STYLES[direction]]}>
      {node.items.map((item, index) => {
        const itemDirection = resolveDirection(directionMode, item.direction, inherited);
        return (
          <ListItem
            key={item.key}
            node={item}
            direction={itemDirection}
            marker={getListMarker(node.ordered, node.start, index, node.depth, itemDirection)}
          />
        );
      })}
    </View>
  );
};
