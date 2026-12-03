'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

import { INSTALL_COMMANDS, PACKAGE_MANAGER_ORDER } from '@/constants/home.constants';
import { useCopyFeedback } from '@/hooks/useCopyFeedback';
import { cn } from '@/lib/cn';
import type { PackageManager } from '@/typescript/home.types';

export function InstallCommand({ className }: { className?: string }) {
  const [manager, setManager] = useState<PackageManager>('pnpm');
  const { isCopied, copy } = useCopyFeedback();
  const command = INSTALL_COMMANDS[manager];

  return (
    <div className={cn('flex w-full flex-col border border-ink bg-panel', className)}>
      <fieldset className="flex border-b border-ink">
        <legend className="sr-only">Package manager</legend>
        {PACKAGE_MANAGER_ORDER.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={manager === name}
            onClick={() => setManager(name)}
            className={cn(
              'label min-h-9 flex-1 cursor-pointer border-e border-ink transition-colors last:border-e-0',
              manager === name
                ? 'bg-ink text-panel'
                : 'text-ink-muted hover:bg-ink/5 hover:text-ink',
            )}
          >
            {name}
          </button>
        ))}
      </fieldset>
      <button
        type="button"
        onClick={() => copy(command)}
        aria-label={`Copy: ${command}`}
        className="group flex min-h-12 cursor-pointer items-center gap-3 px-4 text-start font-mono text-[13px] transition-colors hover:bg-ink/[0.03]"
      >
        <span className="select-none text-signal-text">$</span>
        <span className="flex-1 truncate">{command}</span>
        <span className="label flex items-center gap-1.5 text-ink-muted group-hover:text-ink">
          {isCopied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          {isCopied ? 'Copied' : 'Copy'}
        </span>
      </button>
    </div>
  );
}
