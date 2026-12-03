import Link from 'next/link';

import { LogoMark } from '@/components/LogoMark';
import { npmUrl, repoUrl } from '@/lib/shared';

const FOOTER_LINKS = [
  { label: 'Docs', href: '/docs' },
  { label: 'Playground', href: '/playground' },
  { label: 'llms.txt', href: '/llms.txt' },
  { label: 'GitHub', href: repoUrl },
  { label: 'npm', href: npmUrl },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col justify-between gap-6 px-4 py-8 md:flex-row md:items-center md:px-6">
        <span className="label flex items-center gap-3 text-ink-muted">
          <LogoMark className="size-6" />
          MIT · Phytech · 2026
        </span>
        <nav className="label flex flex-wrap gap-x-6 gap-y-2">
          {FOOTER_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="flex min-h-8 items-center hover:text-signal-text"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
