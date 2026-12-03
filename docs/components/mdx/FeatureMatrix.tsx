import { Check, Minus, Wrench, X } from 'lucide-react';

import { OUR_BADGE_LABEL } from '@/constants/benchmarks.constants';
import {
  COMPARISON_COLUMNS,
  FEATURE_MATRIX,
  FEATURE_STATUS_LABELS,
  LEGEND_STATUSES,
} from '@/constants/comparison.constants';
import { cn } from '@/lib/cn';
import type { ComparisonLibrary, FeatureCell, FeatureStatus } from '@/typescript/comparison.types';

const OURS: ComparisonLibrary = 'ours';

function StatusIcon({ status }: { status: FeatureStatus }) {
  if (status === 'yes') {
    return (
      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-status-yes/15 text-status-yes">
        <Check className="size-3.5" strokeWidth={3} aria-hidden />
      </span>
    );
  }
  if (status === 'partial') {
    return (
      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-status-partial/15 text-status-partial">
        <Wrench className="size-3" strokeWidth={2.5} aria-hidden />
      </span>
    );
  }
  if (status === 'no') {
    return (
      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-status-no/15 text-status-no">
        <X className="size-3.5" strokeWidth={3} aria-hidden />
      </span>
    );
  }
  if (status === 'unknown') {
    return (
      <span className="flex size-5 shrink-0 items-center justify-center text-fd-muted-foreground/60">
        <Minus className="size-3.5" aria-hidden />
      </span>
    );
  }
  return null;
}

function FeatureCellView({ cell }: { cell: FeatureCell }) {
  const label = FEATURE_STATUS_LABELS[cell.status];
  return (
    <span className="flex items-start gap-2">
      <StatusIcon status={cell.status} />
      {label ? <span className="sr-only">{label}</span> : null}
      {cell.text ? (
        <span
          className={cn(
            'min-w-0 pt-px leading-snug [overflow-wrap:anywhere]',
            cell.status === 'info' ? 'text-fd-foreground' : 'text-fd-muted-foreground',
          )}
        >
          {cell.text}
        </span>
      ) : null}
    </span>
  );
}

const OUR_COLUMN = 'bg-signal/[0.07] border-x-2 border-signal/40';

export function FeatureMatrix() {
  return (
    <figure className="not-prose my-6 grid min-w-0 grid-cols-[minmax(0,1fr)] gap-3">
      <div className="overflow-x-auto rounded-xl border border-fd-border bg-fd-card [contain:paint]">
        <table className="w-full min-w-[760px] table-fixed border-collapse text-[13px] leading-snug">
          <thead>
            <tr>
              <th className="sticky start-0 z-10 w-36 bg-fd-card" aria-label="Feature" />
              {COMPARISON_COLUMNS.map((column) => (
                <th
                  key={column.id}
                  scope="col"
                  className={cn(
                    'px-3 pt-4 pb-3 text-start align-bottom font-normal',
                    column.id === OURS && cn(OUR_COLUMN, 'border-t-2'),
                  )}
                >
                  {column.id === OURS ? (
                    <span className="mb-1.5 inline-block rounded-full bg-signal px-2 py-px text-[11px] font-semibold text-white">
                      {OUR_BADGE_LABEL}
                    </span>
                  ) : null}
                  <span className="block text-[11px] text-fd-muted-foreground">
                    {column.prefix}
                  </span>
                  <span
                    className={cn(
                      'block text-sm font-semibold',
                      column.id === OURS && 'text-signal-text',
                    )}
                  >
                    {column.name}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {FEATURE_MATRIX.map((row, index) => (
              <tr key={row.label} className="border-t border-fd-border">
                <th
                  scope="row"
                  className="sticky start-0 z-10 bg-fd-card px-4 py-3 text-start font-medium text-fd-foreground"
                >
                  {row.label}
                </th>
                {COMPARISON_COLUMNS.map((column) => (
                  <td
                    key={column.id}
                    className={cn(
                      'px-3 py-3 align-top',
                      column.id === OURS &&
                        cn(OUR_COLUMN, index === FEATURE_MATRIX.length - 1 && 'border-b-2'),
                    )}
                  >
                    <FeatureCellView cell={row.cells[column.id]} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-fd-muted-foreground">
        {LEGEND_STATUSES.map((status) => (
          <span key={status} className="flex items-center gap-1.5">
            <StatusIcon status={status} />
            {FEATURE_STATUS_LABELS[status]}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
