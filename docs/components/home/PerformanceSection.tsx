import { ArrowRight, Gauge } from 'lucide-react';
import Link from 'next/link';

import { SectionTitle } from '@/components/home/SectionTitle';
import { BENCHMARK_ROWS, CTA_LINKS } from '@/constants/home.constants';

const MAX_MS = Math.max(...BENCHMARK_ROWS.map((row) => row.fullMs));

const toWidth = (ms: number) => ({ width: `${Math.max((ms / MAX_MS) * 100, 1)}%` });

export function PerformanceSection() {
  return (
    <section className="border-y border-rule bg-band">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-12 px-4 py-24 md:px-6">
        <SectionTitle
          icon={Gauge}
          eyebrow="Performance"
          title="Finished blocks are parsed once."
          description="Each chunk re-parses only the last block. Settled blocks keep their identity, so React skips them. Measured with pnpm bench, Node 24, Apple Silicon."
        />
        <div className="border border-ink bg-surface">
          <div className="label grid grid-cols-[6rem_1fr_5rem] gap-4 border-b border-ink px-5 py-3 text-ink-muted md:grid-cols-[8rem_1fr_7rem_5rem]">
            <span>Document</span>
            <span>Parse time per chunk</span>
            <span className="hidden text-end md:block">ms</span>
            <span className="text-end">Faster</span>
          </div>
          {BENCHMARK_ROWS.map((row) => (
            <div
              key={row.size}
              className="grid grid-cols-[6rem_1fr_5rem] items-center gap-4 border-b border-rule px-5 py-5 last:border-b-0 md:grid-cols-[8rem_1fr_7rem_5rem]"
            >
              <span className="text-base font-semibold">{row.size} chars</span>
              <div className="flex flex-col gap-1.5">
                <div className="h-3 bg-signal" style={toWidth(row.incrementalMs)} />
                <div className="h-3 bg-rule-strong" style={toWidth(row.fullMs)} />
              </div>
              <span className="tabular hidden flex-col text-end font-mono text-sm md:flex">
                <span className="text-signal-text">{row.incrementalMs.toFixed(3)}</span>
                <span className="text-ink-muted">{row.fullMs.toFixed(3)}</span>
              </span>
              <span className="tabular text-end text-2xl font-semibold tracking-[-0.03em]">
                {Math.round(row.fullMs / row.incrementalMs)}×
              </span>
            </div>
          ))}
          <div className="label flex gap-6 border-t border-ink px-5 py-3 text-ink-muted">
            <span className="flex items-center gap-2">
              <span className="size-2.5 bg-signal" />
              Incremental
            </span>
            <span className="flex items-center gap-2">
              <span className="size-2.5 bg-rule-strong" />
              Full re-parse
            </span>
          </div>
        </div>
        <Link
          href={CTA_LINKS.benchmarks}
          className="group flex items-center gap-2 self-start text-sm font-medium text-ink-muted transition-colors hover:text-ink"
        >
          Compared with other React Native Markdown libraries, streaming is 19–26× faster per chunk
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}
