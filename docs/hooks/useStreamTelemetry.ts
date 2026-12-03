'use client';

import {
  type BlockNode,
  createIncrementalParser,
  parseMarkdown,
} from '@phytech/react-native-markdown';
import { useEffect, useRef, useState } from 'react';

import {
  EMPTY_TELEMETRY,
  TELEMETRY_REPLAY_STEP,
  TELEMETRY_SAMPLE_LIMIT,
} from '@/constants/telemetry.constants';
import type { StreamTelemetry } from '@/typescript/telemetry.types';
import { average, countReusedBlocks, getReplayPrefixes, pushSample } from '@/utils/telemetry.utils';

const measure = <Result>(run: () => Result): [Result, number] => {
  const start = performance.now();
  const result = run();
  return [result, performance.now() - start];
};

export const useStreamTelemetry = (text: string): StreamTelemetry => {
  const parser = useRef(createIncrementalParser());
  const previousBlocks = useRef<BlockNode[]>([]);
  const samples = useRef({ incremental: [] as number[], full: [] as number[], chunks: 0 });
  const [telemetry, setTelemetry] = useState(EMPTY_TELEMETRY);

  useEffect(() => {
    if (!text) {
      parser.current = createIncrementalParser();
      previousBlocks.current = [];
      samples.current = { incremental: [], full: [], chunks: 0 };
      setTelemetry(EMPTY_TELEMETRY);
      return;
    }
    const current = samples.current;
    const isColdStart = previousBlocks.current.length === 0;
    const replay = isColdStart ? getReplayPrefixes(text, TELEMETRY_REPLAY_STEP) : [text];
    let blocks = isColdStart ? parser.current.parse(replay[0]).blocks : previousBlocks.current;
    let previous = blocks;
    for (const chunk of isColdStart ? replay.slice(1) : replay) {
      previous = blocks;
      const [document, incrementalMs] = measure(() => parser.current.parse(chunk));
      const [, fullMs] = measure(() => parseMarkdown(chunk));
      blocks = document.blocks;
      current.incremental = pushSample(current.incremental, incrementalMs, TELEMETRY_SAMPLE_LIMIT);
      current.full = pushSample(current.full, fullMs, TELEMETRY_SAMPLE_LIMIT);
    }
    current.chunks += replay.length;
    setTelemetry({
      characters: text.length,
      chunks: current.chunks,
      blocks: blocks.length,
      reusedBlocks: countReusedBlocks(previous, blocks),
      incrementalMs: average(current.incremental),
      fullMs: average(current.full),
    });
    previousBlocks.current = blocks;
  }, [text]);

  return telemetry;
};
