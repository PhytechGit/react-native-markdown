import { Text, View } from 'react-native';

import type { TableAlign, TableCell } from '@/core';
import { getTableAlignStyle } from '@/renderer/constants/styles.constants';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { InlineNodes } from '@/renderer/inline/InlineNodes';

interface TableRowProps {
  cells: TableCell[];
  align: TableAlign[];
  widths: number[];
  isHeader?: boolean;
  isStriped?: boolean;
}

export const TableRow = ({
  cells,
  align,
  widths,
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
      {widths.map((width, column) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: table columns are identified only by position
        <View key={column} style={[styles.tableCell, { width }]}>
          <Text {...textProps} style={[textStyle, getTableAlignStyle(align[column] ?? null)]}>
            <InlineNodes nodes={cells[column]?.children ?? []} />
          </Text>
        </View>
      ))}
    </View>
  );
};
