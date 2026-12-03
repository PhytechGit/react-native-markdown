import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { BookOpen, SquareTerminal } from 'lucide-react';

import { Logo } from '@/components/Logo';
import { repoUrl } from '@/lib/shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <Logo />,
    },
    links: [
      { text: 'Docs', url: '/docs', active: 'nested-url', icon: <BookOpen /> },
      { text: 'Playground', url: '/playground', icon: <SquareTerminal /> },
    ],
    githubUrl: repoUrl,
  };
}
