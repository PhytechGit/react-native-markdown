'use client';

import dynamic from 'next/dynamic';

import { PreviewSkeleton } from '@/components/live/PreviewSkeleton';

export const LiveMarkdown = dynamic(() => import('@/components/live/MarkdownView'), {
  ssr: false,
  loading: PreviewSkeleton,
});
