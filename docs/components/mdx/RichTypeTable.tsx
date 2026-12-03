import { TypeTable } from 'fumadocs-ui/components/type-table';
import type { ComponentProps } from 'react';

import { renderInline } from '@/components/mdx/InlineText';

type TypeTableProps = ComponentProps<typeof TypeTable>;

export function RichTypeTable({ type, ...props }: TypeTableProps) {
  const rows = Object.fromEntries(
    Object.entries(type).map(([name, row]) => [
      name,
      { ...row, description: renderInline(row.description), returns: renderInline(row.returns) },
    ]),
  );
  return <TypeTable type={rows} {...props} />;
}
