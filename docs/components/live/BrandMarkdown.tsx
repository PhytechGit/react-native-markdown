'use client';

import { LiveMarkdown } from '@/components/live/LiveMarkdown';
import { useBrandTheme } from '@/hooks/useBrandTheme';
import type { MarkdownViewProps } from '@/typescript/live.types';

export function BrandMarkdown(props: MarkdownViewProps) {
  return <LiveMarkdown theme={useBrandTheme()} {...props} />;
}
