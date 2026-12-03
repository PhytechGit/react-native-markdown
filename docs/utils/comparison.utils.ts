import type {
  ComparisonColumn,
  FeatureCell,
  FeatureRow,
  FeatureStatus,
} from '@/typescript/comparison.types';

export const formatFeatureCell = (
  cell: FeatureCell,
  symbols: Record<FeatureStatus, string>,
): string => [symbols[cell.status], cell.text].filter(Boolean).join(' ');

export const featureMatrixToMarkdown = (
  columns: readonly ComparisonColumn[],
  rows: readonly FeatureRow[],
  symbols: Record<FeatureStatus, string>,
): string => {
  const header = `| | ${columns.map((column) => `${column.prefix}${column.name}`).join(' | ')} |`;
  const divider = `| --- |${columns.map(() => ' --- |').join('')}`;
  const body = rows.map(
    (row) =>
      `| ${row.label} | ${columns.map((column) => formatFeatureCell(row.cells[column.id], symbols)).join(' | ')} |`,
  );
  return [header, divider, ...body].join('\n');
};
