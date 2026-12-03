'use client';

import { LiveMarkdown } from '@/components/live/LiveMarkdown';
import { useLoopingStream } from '@/hooks/useLoopingStream';
import type { MarkdownViewProps } from '@/typescript/live.types';

export function StreamingMarkdown({ source, ...config }: MarkdownViewProps) {
  const stream = useLoopingStream(source);
  return (
    <LiveMarkdown source={stream.text} streaming={stream.isStreaming} streamingCaret {...config} />
  );
}
