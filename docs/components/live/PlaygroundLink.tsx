import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

import { PLAYGROUND_LINK_LABEL } from '@/constants/live.constants';
import { cn } from '@/lib/cn';
import { getPlaygroundUrl } from '@/utils/shareSource.utils';

export function PlaygroundLink({ source, className }: { source: string; className?: string }) {
  return (
    <Link
      href={getPlaygroundUrl(source)}
      className={cn(
        'label inline-flex min-h-8 items-center gap-1 text-ink-muted transition-colors hover:text-signal-text',
        className,
      )}
    >
      {PLAYGROUND_LINK_LABEL}
      <ArrowUpRight className="size-3.5" />
    </Link>
  );
}
