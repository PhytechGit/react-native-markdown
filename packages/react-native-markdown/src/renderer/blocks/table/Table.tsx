import { ScrollView, View } from 'react-native';

import type { TableNode } from '@/core';
import { TableRow } from '@/renderer/blocks/table/TableRow';
import { useColumnWidths } from '@/renderer/hooks/useColumnWidths';
import { useContainerWidth } from '@/renderer/hooks/useContainerWidth';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { LAYOUT_DIRECTION_STYLES } from '@/renderer/styles/direction.styles';
import type { DirectionalBlockProps } from '@/renderer/typescript/blocks.types';

export const Table = ({ node, direction }: DirectionalBlockProps<TableNode>) => {
  const { styles, theme } = useMarkdownContext();
  const { width, onLayout } = useContainerWidth();
  const widths = useColumnWidths(node, theme, width);
  return (
    <View onLayout={onLayout} style={LAYOUT_DIRECTION_STYLES[direction]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.table}>
          <TableRow
            cells={node.header}
            align={node.align}
            widths={widths}
            direction={direction}
            isHeader
          />
          {node.rows.map((row, index) => (
            <TableRow
              // biome-ignore lint/suspicious/noArrayIndexKey: table rows are identified only by position
              key={index}
              cells={row}
              align={node.align}
              widths={widths}
              direction={direction}
              isStriped={index % 2 === 1}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
};
