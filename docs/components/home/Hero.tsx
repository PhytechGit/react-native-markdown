import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { InstallCommand } from '@/components/home/InstallCommand';
import { StreamStage } from '@/components/home/StreamStage';
import { CTA_LINKS, HERO_META, HERO_SPECS } from '@/constants/home.constants';

export function Hero() {
  return (
    <section className="flex flex-col gap-12 px-4 pt-10 pb-24 md:px-6 md:pt-16">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-10">
        <p className="inline-flex items-center gap-2 self-start rounded-full border border-rule py-1 ps-1 pe-3 text-sm text-ink-muted">
          <span className="rounded-full bg-signal px-2 py-0.5 text-xs font-semibold text-white">
            {HERO_META.version}
          </span>
          {HERO_META.tagline}
        </p>
        <h1 className="text-[clamp(2.75rem,7.6vw,7rem)] leading-[0.92] font-semibold tracking-[-0.055em]">
          <span className="reveal-line">
            <span>Markdown for React Native.</span>
          </span>
          <span className="reveal-line text-ink-muted">
            <span>Pure JS. Built to stream AI.</span>
          </span>
        </h1>
        <div className="grid gap-8 border-t border-rule pt-8 lg:grid-cols-12 [&>*]:min-w-0">
          <p className="text-lg leading-relaxed text-pretty lg:col-span-4">
            No native modules, just React Native components. Tables, code, math, right-to-left text
            and your own components, with a streaming parser that only re-parses the last block.
          </p>
          <dl className="lg:col-span-4">
            {HERO_SPECS.map(({ label, value }) => (
              <div
                key={label}
                className="flex justify-between gap-4 border-b border-rule py-2 first:pt-0"
              >
                <dt className="label pt-0.5 text-ink-muted">{label}</dt>
                <dd className="text-sm font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-col gap-2 lg:col-span-4">
            <InstallCommand />
            <div className="grid grid-cols-2 gap-2">
              <Link
                href={CTA_LINKS.quickStart}
                className="flex min-h-12 items-center justify-between bg-signal px-4 text-sm font-semibold text-white transition-colors hover:bg-signal-text"
              >
                Quick start
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href={CTA_LINKS.playground}
                className="flex min-h-12 items-center justify-between border border-ink px-4 text-sm font-semibold transition-colors hover:bg-ink hover:text-panel"
              >
                Playground
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <StreamStage />
    </section>
  );
}
