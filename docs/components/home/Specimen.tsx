import { LayoutGrid } from 'lucide-react';

import { MarkdownSource } from '@/components/home/MarkdownSource';
import { SectionTitle } from '@/components/home/SectionTitle';
import { BrandMarkdown } from '@/components/live/BrandMarkdown';
import { PlaygroundLink } from '@/components/live/PlaygroundLink';
import { SPECIMENS } from '@/constants/home.constants';

const COLUMN = 'grid md:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)_minmax(0,1.15fr)]';

export function Specimen() {
  return (
    <section className="border-y border-rule bg-band">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-12 px-4 py-24 md:px-6">
        <SectionTitle
          icon={LayoutGrid}
          eyebrow="Coverage"
          title="What the model writes, and what your users see."
          description="Every output cell below is the library itself, rendering through React Native Web."
        />
        <div className="border border-ink bg-surface">
          <div className={`${COLUMN} label hidden border-b border-ink text-ink-muted md:grid`}>
            <span className="px-5 py-3">Feature</span>
            <span className="border-s border-rule px-5 py-3">Markdown</span>
            <span className="border-s border-rule px-5 py-3">Rendered</span>
          </div>
          <ol>
            {SPECIMENS.map((specimen) => (
              <li key={specimen.id} className={`${COLUMN} border-b border-rule last:border-b-0`}>
                <div className="flex flex-col gap-2 px-5 py-6">
                  <h3 className="text-xl font-semibold tracking-[-0.02em]">{specimen.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-muted">{specimen.description}</p>
                  <PlaygroundLink source={specimen.source} className="mt-auto self-start" />
                </div>
                <div className="min-w-0 border-rule bg-fd-muted/70 px-5 py-6 md:border-s">
                  <MarkdownSource source={specimen.source} className="text-[12px]" />
                </div>
                <div className="min-w-0 border-rule bg-preview px-5 py-6 md:border-s">
                  <BrandMarkdown source={specimen.source} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
