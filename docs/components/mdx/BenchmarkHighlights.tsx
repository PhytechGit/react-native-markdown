import { BENCHMARK_HIGHLIGHTS } from '@/constants/benchmarks.constants';

export function BenchmarkHighlights() {
  return (
    <dl className="not-prose my-6 grid gap-3 md:grid-cols-3">
      {BENCHMARK_HIGHLIGHTS.map((highlight) => (
        <div
          key={highlight.label}
          className="flex flex-col gap-2 rounded-xl border border-fd-border bg-fd-card p-5"
        >
          <dt className="order-2 text-sm font-medium text-fd-foreground">{highlight.label}</dt>
          <dd className="order-1 text-4xl font-semibold tracking-[-0.04em] text-signal-text tabular">
            {highlight.value}
          </dd>
          <dd className="order-3 text-sm leading-relaxed text-fd-muted-foreground">
            {highlight.detail}
          </dd>
        </div>
      ))}
    </dl>
  );
}
