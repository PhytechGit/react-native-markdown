import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { InstallCommand } from '@/components/home/InstallCommand';
import { CTA_LINKS } from '@/constants/home.constants';

export function ClosingSection() {
  return (
    <section className="mx-auto grid w-full max-w-[1400px] gap-10 px-4 py-28 md:px-6 lg:grid-cols-12 lg:items-end [&>*]:min-w-0">
      <h2 className="text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] font-semibold tracking-[-0.05em] lg:col-span-7">
        One install.
        <span className="block text-ink-muted">Zero native code.</span>
      </h2>
      <div className="flex flex-col gap-2 lg:col-span-5">
        <InstallCommand />
        <Link
          href={CTA_LINKS.quickStart}
          className="flex min-h-12 items-center justify-between bg-signal px-4 text-sm font-semibold text-white transition-colors hover:bg-signal-text"
        >
          Read the quick start
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
