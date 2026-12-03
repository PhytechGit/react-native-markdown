import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface SectionTitleProps {
  icon: LucideIcon;
  eyebrow: string;
  title: ReactNode;
  description?: string;
}

export function SectionTitle({ icon: Icon, eyebrow, title, description }: SectionTitleProps) {
  return (
    <div className="flex max-w-3xl flex-col gap-4">
      <span className="inline-flex items-center gap-2 text-sm font-medium text-signal-text">
        <Icon className="size-4" aria-hidden />
        {eyebrow}
      </span>
      <h2 className="text-3xl leading-[1.08] font-semibold tracking-[-0.035em] text-balance md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="text-lg leading-relaxed text-ink-muted text-pretty">{description}</p>
      ) : null}
    </div>
  );
}
