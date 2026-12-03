import type { Metadata } from 'next';
import { Suspense } from 'react';

import { Playground } from '@/components/playground/Playground';
import { PLAYGROUND_LABELS } from '@/constants/playground.constants';

export const metadata: Metadata = {
  title: PLAYGROUND_LABELS.title,
  description: PLAYGROUND_LABELS.description,
};

export default function PlaygroundPage() {
  return (
    <main className="mx-auto flex h-[calc(100dvh-3.5rem)] w-full max-w-[1400px] flex-col gap-4 px-4 py-6 md:px-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">{PLAYGROUND_LABELS.title}</h1>
        <p className="text-sm text-fd-muted-foreground">{PLAYGROUND_LABELS.description}</p>
      </div>
      <Suspense>
        <Playground />
      </Suspense>
    </main>
  );
}
