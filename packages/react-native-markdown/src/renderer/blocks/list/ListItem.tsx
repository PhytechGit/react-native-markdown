import { Text, View } from 'react-native';

import type { ListItemNode } from '@/core';
import { TaskCheckbox } from '@/renderer/blocks/list/TaskCheckbox';
import { DirectionContext } from '@/renderer/context/markdown.context';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { useNodeRenderers } from '@/renderer/hooks/useNodeRenderers';
import { LAYOUT_DIRECTION_STYLES } from '@/renderer/styles/direction.styles';
import type { DirectionalBlockProps } from '@/renderer/typescript/blocks.types';

interface ListItemProps extends DirectionalBlockProps<ListItemNode> {
  marker: string | null;
}

export const ListItem = ({ node, direction, marker }: ListItemProps) => {
  const { styles, textProps } = useMarkdownContext();
  const { Blocks } = useNodeRenderers();
  const isTask = node.checked !== null && node.taskIndex !== null;
  return (
    <DirectionContext.Provider value={direction}>
      <View style={[styles.listItem, LAYOUT_DIRECTION_STYLES[direction]]}>
        <View style={styles.listMarkerBox}>
          {isTask ? (
            <TaskCheckbox checked={node.checked === true} taskIndex={node.taskIndex ?? 0} />
          ) : (
            <Text {...textProps} style={styles.listMarker}>
              {marker}
            </Text>
          )}
        </View>
        <View style={styles.listItemContent}>
          <Blocks nodes={node.children} />
        </View>
      </View>
    </DirectionContext.Provider>
  );
};
