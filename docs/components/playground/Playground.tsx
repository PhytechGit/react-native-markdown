'use client';

import { DARK_THEME, LIGHT_THEME } from '@phytech/react-native-markdown';
import { useSearchParams } from 'next/navigation';

import { LiveMarkdown } from '@/components/live/LiveMarkdown';
import { PlaygroundToolbar } from '@/components/playground/PlaygroundToolbar';
import { PLAYGROUND_LABELS } from '@/constants/playground.constants';
import { usePlaygroundState } from '@/hooks/usePlaygroundState';
import { decodeSource, PLAYGROUND_SOURCE_PARAM } from '@/utils/shareSource.utils';

const PANE_HEADER = 'border-b px-4 py-2 text-xs font-medium text-fd-muted-foreground';

export function Playground() {
  const searchParams = useSearchParams();
  const state = usePlaygroundState(decodeSource(searchParams.get(PLAYGROUND_SOURCE_PARAM)));
  const theme = state.scheme === 'dark' ? DARK_THEME : LIGHT_THEME;

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border bg-fd-card shadow-xl shadow-brand/5">
      <PlaygroundToolbar state={state} />
      <div className="grid min-h-0 flex-1 lg:grid-cols-2">
        <div className="flex min-h-[420px] flex-col border-b lg:border-e lg:border-b-0">
          <div className={PANE_HEADER}>
            {PLAYGROUND_LABELS.source} · {state.source.length} {PLAYGROUND_LABELS.characters}
          </div>
          <textarea
            value={state.source}
            onChange={(event) => state.editSource(event.target.value)}
            spellCheck={false}
            dir="auto"
            aria-label={PLAYGROUND_LABELS.source}
            className="flex-1 resize-none bg-transparent p-4 font-mono text-[13px] leading-relaxed outline-none"
          />
        </div>
        <div className="flex min-h-[420px] flex-col">
          <div className={PANE_HEADER}>{PLAYGROUND_LABELS.preview}</div>
          <div
            className="flex-1 overflow-y-auto p-5"
            style={{ backgroundColor: theme.colors.background }}
          >
            <LiveMarkdown
              source={state.previewText}
              scheme={state.scheme}
              direction={state.direction}
              codeThemes={state.codeThemes}
              streaming={state.isStreaming}
              streamingCaret
            />
          </div>
        </div>
      </div>
    </div>
  );
}
