import type { StreamTelemetry } from '@/typescript/telemetry.types';

export const TELEMETRY_SAMPLE_LIMIT = 24;

export const TELEMETRY_DECIMALS = 3;

export const TELEMETRY_REPLAY_STEP = 6;

export const EMPTY_TELEMETRY: StreamTelemetry = {
  characters: 0,
  chunks: 0,
  blocks: 0,
  reusedBlocks: 0,
  incrementalMs: 0,
  fullMs: 0,
};
