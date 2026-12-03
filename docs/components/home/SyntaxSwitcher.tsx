'use client';

import { useState } from 'react';

import { MarkdownSource } from '@/components/home/MarkdownSource';
import { BrandMarkdown } from '@/components/live/BrandMarkdown';
import { SYNTAX_VARIANTS } from '@/constants/home.constants';
import { cn } from '@/lib/cn';

export function SyntaxSwitcher() {
  const [activeId, setActiveId] = useState(SYNTAX_VARIANTS[0]?.id);
  const active = SYNTAX_VARIANTS.find(({ id }) => id === activeId) ?? SYNTAX_VARIANTS[0];

  return (
    <div className="flex flex-col border border-ink bg-panel">
      <div className="flex border-b border-ink" role="tablist">
        {SYNTAX_VARIANTS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={id === active?.id}
            onClick={() => setActiveId(id)}
            className={cn(
              'label min-h-11 flex-1 cursor-pointer border-e border-ink transition-colors last:border-e-0',
              id === active?.id
                ? 'bg-ink text-panel'
                : 'text-ink-muted hover:bg-ink/5 hover:text-ink',
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-3 border-b border-rule bg-fd-muted/70 p-5">
        <span className="label text-ink-muted">{active?.hint}</span>
        {active ? <MarkdownSource source={active.source} className="text-[12px]" /> : null}
      </div>
      <div className="bg-preview p-5">
        {active ? <BrandMarkdown key={active.id} source={active.source} /> : null}
      </div>
    </div>
  );
}
