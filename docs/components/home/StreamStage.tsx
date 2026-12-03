'use client';

import type { ReactNode } from 'react';

import { MarkdownSource } from '@/components/home/MarkdownSource';
import { TelemetryPanel } from '@/components/home/TelemetryPanel';
import { LiveMarkdown } from '@/components/live/LiveMarkdown';
import { HERO_SOURCE, STAGE_LABELS } from '@/constants/home.constants';
import { useBrandTheme } from '@/hooks/useBrandTheme';
import { useLoopingStream } from '@/hooks/useLoopingStream';
import { cn } from '@/lib/cn';

interface PanelHeaderProps {
  title: string;
  detail: ReactNode;
}

function PanelHeader({ title, detail }: PanelHeaderProps) {
  return (
    <div className="label flex min-h-11 items-center justify-between gap-3 border-b border-ink px-4">
      <span>{title}</span>
      <span className="truncate font-mono text-xs font-normal text-ink-muted">{detail}</span>
    </div>
  );
}

export function StreamStage() {
  const stream = useLoopingStream(HERO_SOURCE);
  const theme = useBrandTheme();
  const status = stream.isStreaming ? STAGE_LABELS.streaming : STAGE_LABELS.complete;

  return (
    <div className="mx-auto grid w-full max-w-[1400px] border border-ink bg-panel lg:grid-cols-[1.05fr_1fr_0.62fr]">
      <div className="flex min-w-0 flex-col border-b border-ink lg:border-e lg:border-b-0">
        <PanelHeader title={STAGE_LABELS.input} detail={STAGE_LABELS.inputFile} />
        <MarkdownSource
          source={stream.text}
          hasCaret={stream.isStreaming}
          hasLineNumbers
          className="min-h-[300px] flex-1 px-2 py-5 text-[12.5px] lg:min-h-[620px]"
        />
      </div>
      <div className="flex min-w-0 flex-col border-b border-ink lg:border-e lg:border-b-0">
        <PanelHeader title={STAGE_LABELS.output} detail={STAGE_LABELS.outputComponent} />
        <div className="flex flex-1 items-center justify-center bg-fd-muted px-6 py-10">
          <div className="crop-marks w-full max-w-[320px] p-3">
            <div className="flex h-[560px] flex-col overflow-hidden rounded-[22px] border-[6px] border-ink bg-preview">
              <div className="flex items-center justify-between px-4 pt-2 font-mono text-[10px]">
                <span>9:41</span>
                <span className="h-4 w-16 rounded-full bg-ink" />
                <span>100%</span>
              </div>
              <div className="flex flex-1 flex-col justify-end overflow-hidden px-3.5 pb-4 [mask-image:linear-gradient(to_bottom,transparent,black_56px)]">
                <div className="shrink-0">
                  <LiveMarkdown
                    source={stream.text}
                    streaming={stream.isStreaming}
                    streamingCaret
                    theme={theme}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex min-w-0 flex-col">
        <PanelHeader
          title={STAGE_LABELS.telemetry}
          detail={
            <span className="flex items-center gap-2">
              <span
                className={cn(
                  'size-2 rounded-full',
                  stream.isStreaming ? 'animate-signal bg-signal' : 'bg-rule-strong',
                )}
              />
              {status}
            </span>
          }
        />
        <TelemetryPanel text={stream.text} />
      </div>
    </div>
  );
}
