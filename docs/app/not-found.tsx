import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { MarkdownSource } from '@/components/home/MarkdownSource';
import { NOT_FOUND_SOURCE } from '@/constants/site.constants';
import { baseOptions } from '@/lib/layout.shared';

export default function NotFound() {
  return (
    <HomeLayout {...baseOptions()}>
      <main className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col gap-10 px-4 py-20 md:px-6">
        <span className="text-sm font-medium text-signal-text">Page not found</span>
        <h1 className="text-[clamp(3rem,8vw,7rem)] leading-[0.9] font-bold tracking-[-0.055em]">
          This page didn’t render.
        </h1>
        <div className="max-w-xl border border-ink bg-panel p-5">
          <MarkdownSource source={NOT_FOUND_SOURCE} hasCaret />
        </div>
        <Link
          href="/docs"
          className="flex min-h-12 max-w-xs items-center justify-between bg-signal px-4 text-sm font-semibold text-white transition-colors hover:bg-signal-text"
        >
          Back to the docs
          <ArrowRight className="size-4" />
        </Link>
      </main>
    </HomeLayout>
  );
}
