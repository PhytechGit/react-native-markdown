import type { SVGProps } from 'react';

import { cn } from '@/lib/cn';

export function LogoMark({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn('logo-mark', className)} {...props}>
      <rect width="32" height="32" rx="7.5" className="fill-ink" />
      <g strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M12.8 7.5 10.6 24.5" className="stroke-surface" />
        <path d="M20.4 7.5 18.2 24.5" className="stroke-surface" />
        <path d="M7 19.4h17.5" className="stroke-surface" />
        <path d="M7.5 12.6h17.5" pathLength={1} className="logo-mark-heading stroke-signal" />
      </g>
    </svg>
  );
}
