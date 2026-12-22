import { Text, View } from 'react-native';

import type { Direction, TableAlign, TableCell } from '@/core';
import { getTableAlignStyle, TABLE_CELL_START_STYLES } from '@/renderer/constants/styles.constants';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { InlineNodes } from '@/renderer/inline/InlineNodes';
import { LAYOUT_DIRECTION_STYLES, TEXT_DIRECTION_STYLES } from '@/renderer/styles/direction.styles';

interface TableRowProps {
  cells: TableCell[];
  align: TableAlign[];
  widths: number[];
  direction: Direction;
  isHeader?: boolean;
  isStriped?: boolean;
}

export const TableRow = ({
  cells,
  align,
  widths,
  direction,
  isHeader = false,
  isStriped = false,
}: TableRowProps) => {
  const { styles, textProps } = useMarkdownContext();
  const rowStyle = isHeader ? styles.tableHeaderRow : styles.tableRow;
  const textStyle = isHeader ? styles.tableHeaderCellText : styles.tableCellText;
  return (
    <View
      accessibilityRole={isHeader ? 'header' : undefined}
      style={[rowStyle, isStriped && styles.tableStripedRow]}
    >
      {widths.map((width, column) => {
        const cell = cells[column];
        const cellAlign = align[column] ?? null;
        const textDirection = cell?.direction ?? 'ltr';
        return (
          <View
            // biome-ignore lint/suspicious/noArrayIndexKey: table columns are identified only by position
            key={column}
            style={[
              styles.tableCell,
              { width },
              LAYOUT_DIRECTION_STYLES[direction],
              !cellAlign && TABLE_CELL_START_STYLES.start,
            ]}
          >
            <Text
              {...textProps}
              style={[
                textStyle,
                LAYOUT_DIRECTION_STYLES[textDirection],
                TEXT_DIRECTION_STYLES[textDirection],
                getTableAlignStyle(cellAlign),
              ]}
            >
              <InlineNodes nodes={cell?.children ?? []} />
            </Text>
          </View>
        );
      })}
    </View>
  );
};
