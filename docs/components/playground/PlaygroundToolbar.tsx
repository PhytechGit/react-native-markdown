'use client';

import { Play, RotateCcw } from 'lucide-react';

import { ExampleSelect } from '@/components/playground/ExampleSelect';
import { SegmentedControl } from '@/components/playground/SegmentedControl';
import {
  DIRECTION_OPTIONS,
  PLAYGROUND_LABELS,
  PLAYGROUND_SCHEME_OPTIONS,
} from '@/constants/playground.constants';
import type { PlaygroundState } from '@/hooks/usePlaygroundState';
import { CODE_THEME_OPTIONS, DEMOS } from '~/constants/demos.constants';

const DEMO_OPTIONS = DEMOS.map(({ id, title }) => ({ value: id, label: title }));

export function PlaygroundToolbar({ state }: { state: PlaygroundState }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b px-4 py-3">
      <ExampleSelect
        label={PLAYGROUND_LABELS.example}
        options={DEMO_OPTIONS}
        value={state.demoId}
        onChange={state.setDemoId}
      />
      <SegmentedControl
        label={PLAYGROUND_LABELS.scheme}
        options={PLAYGROUND_SCHEME_OPTIONS}
        value={state.schemePreference}
        onChange={state.setSchemePreference}
      />
      <SegmentedControl
        label={PLAYGROUND_LABELS.direction}
        options={DIRECTION_OPTIONS}
        value={state.direction}
        onChange={state.setDirection}
      />
      <SegmentedControl
        label={PLAYGROUND_LABELS.codeTheme}
        options={CODE_THEME_OPTIONS}
        value={state.codeThemeId}
        onChange={state.setCodeThemeId}
      />
      <div className="ms-auto flex gap-2">
        <button
          type="button"
          onClick={state.reset}
          className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs transition-colors hover:bg-fd-accent"
        >
          <RotateCcw className="size-3.5" />
          {PLAYGROUND_LABELS.reset}
        </button>
        <button
          type="button"
          onClick={state.startStream}
          className="inline-flex items-center gap-1.5 rounded-lg bg-fd-primary px-3 py-1.5 text-xs font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
        >
          <Play className="size-3.5" />
          {PLAYGROUND_LABELS.stream}
        </button>
      </div>
    </div>
  );
}
