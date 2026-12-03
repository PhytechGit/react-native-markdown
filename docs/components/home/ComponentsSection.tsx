import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import { ArrowRight, Blocks } from 'lucide-react';
import Link from 'next/link';

import { SectionTitle } from '@/components/home/SectionTitle';
import { SyntaxSwitcher } from '@/components/home/SyntaxSwitcher';
import { CTA_LINKS, DEFINE_COMPONENT_SNIPPET } from '@/constants/home.constants';

const POINTS: readonly { label: string; text: string }[] = [
  { label: 'Props', text: 'Typed, with your own parse and validation.' },
  { label: 'Streaming', text: 'A placeholder until the block closes.' },
  { label: 'Errors', text: 'Invalid props fall back to a code block.' },
  { label: 'Actions', text: 'Taps come back through onComponentAction.' },
];

export function ComponentsSection() {
  return (
    <section className="mx-auto flex w-full max-w-[1400px] flex-col gap-12 px-4 py-24 md:px-6">
      <SectionTitle
        icon={Blocks}
        eyebrow="Custom components"
        title="Your React components, called from the answer."
        description="Register a chart, card or button once. The model calls it with a fenced block, a directive or a tag."
      />
      <div className="grid gap-10 lg:grid-cols-12 [&>*]:min-w-0">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <dl className="border-t border-rule">
            {POINTS.map(({ label, text }) => (
              <div
                key={label}
                className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-rule py-3"
              >
                <dt className="label pt-0.5 text-ink-muted">{label}</dt>
                <dd className="text-[15px]">{text}</dd>
              </div>
            ))}
          </dl>
          <ServerCodeBlock code={DEFINE_COMPONENT_SNIPPET} lang="tsx" />
          <Link
            href={CTA_LINKS.components}
            className="flex min-h-12 items-center justify-between border border-ink px-4 text-sm font-semibold transition-colors hover:bg-ink hover:text-panel"
          >
            Custom components guide
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="lg:col-span-7">
          <SyntaxSwitcher />
        </div>
      </div>
    </section>
  );
}
