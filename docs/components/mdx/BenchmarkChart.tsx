import {
  BENCHMARK_CHARTS,
  BENCHMARK_LIBRARY_COLORS,
  BENCHMARK_LIBRARY_LABELS,
  MIN_BAR_PERCENT,
  MIN_SLOWDOWN_RATIO,
  OUR_BADGE_LABEL,
  OUR_LIBRARIES,
  WHOLE_RATIO_THRESHOLD,
} from '@/constants/benchmarks.constants';
import { cn } from '@/lib/cn';
import type {
  BenchmarkBar,
  BenchmarkChartId,
  BenchmarkGroup,
  BenchmarkUnit,
} from '@/typescript/benchmark.types';
import { formatBenchmarkValue, formatSlowdown, toBarPercent } from '@/utils/benchmark.utils';

interface BenchmarkRowProps {
  bar: BenchmarkBar;
  max: number;
  fastest: number;
  unit: BenchmarkUnit;
}

function BenchmarkRow({ bar, max, fastest, unit }: BenchmarkRowProps) {
  const isOurs = OUR_LIBRARIES.has(bar.library);
  const slowdown = formatSlowdown(bar.value, fastest, MIN_SLOWDOWN_RATIO, WHOLE_RATIO_THRESHOLD);
  return (
    <li
      className={cn(
        'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 rounded-lg px-3 py-2.5 md:grid-cols-[16rem_minmax(0,1fr)_8.5rem]',
        isOurs && 'bg-signal/[0.07] ring-1 ring-signal/30 ring-inset',
      )}
    >
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="flex min-w-0 items-center gap-2">
          <span
            className={cn(
              'truncate text-sm',
              isOurs ? 'font-semibold' : 'text-fd-muted-foreground',
            )}
          >
            {BENCHMARK_LIBRARY_LABELS[bar.library]}
          </span>
        </span>
        {isOurs || bar.note ? (
          <span className="flex items-center gap-2 text-xs text-fd-muted-foreground">
            {isOurs ? (
              <span className="rounded-full bg-signal px-1.5 py-px text-[11px] font-semibold text-white">
                {OUR_BADGE_LABEL}
              </span>
            ) : null}
            {bar.note}
          </span>
        ) : null}
      </span>
      <span
        className={cn(
          'col-span-2 row-start-2 overflow-hidden rounded-full bg-fd-muted md:col-span-1 md:col-start-2 md:row-start-1',
          isOurs ? 'h-4' : 'h-3',
        )}
      >
        <span
          className={cn('block h-full rounded-full', BENCHMARK_LIBRARY_COLORS[bar.library])}
          style={{ width: `${toBarPercent(bar.value, max, MIN_BAR_PERCENT)}%` }}
        />
      </span>
      <span className="tabular text-end font-mono text-[13px]">
        <span className={isOurs ? 'text-[15px] font-bold text-signal-text' : 'font-medium'}>
          {formatBenchmarkValue(bar.value, unit)}
        </span>
        {slowdown ? <span className="ms-2 text-fd-muted-foreground">{slowdown}</span> : null}
      </span>
    </li>
  );
}

interface BenchmarkGroupViewProps {
  group: BenchmarkGroup;
  unit: BenchmarkUnit;
}

function BenchmarkGroupView({ group, unit }: BenchmarkGroupViewProps) {
  const values = group.bars.map((bar) => bar.value);
  const max = Math.max(...values);
  const fastest = Math.min(...values);
  return (
    <div className="flex flex-col gap-2">
      <p className="px-3 text-xs font-semibold tracking-wide text-fd-muted-foreground">
        {group.label}
      </p>
      <ul className="flex flex-col gap-1">
        {group.bars.map((bar) => (
          <BenchmarkRow key={bar.library} bar={bar} max={max} fastest={fastest} unit={unit} />
        ))}
      </ul>
    </div>
  );
}

export function BenchmarkChart({ id }: { id: BenchmarkChartId }) {
  const chart = BENCHMARK_CHARTS[id];
  return (
    <figure className="not-prose my-6 flex flex-col gap-5 rounded-xl border border-fd-border bg-fd-card p-3 md:p-4">
      <figcaption className="flex flex-col gap-1 px-3 pt-2">
        <span className="text-base font-semibold text-fd-foreground">{chart.title}</span>
        <span className="text-sm text-fd-muted-foreground">{chart.description}</span>
      </figcaption>
      {chart.groups.map((group) => (
        <BenchmarkGroupView key={group.label} group={group} unit={chart.unit} />
      ))}
    </figure>
  );
}
