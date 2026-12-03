export interface StreamTelemetry {
  characters: number;
  chunks: number;
  blocks: number;
  reusedBlocks: number;
  incrementalMs: number;
  fullMs: number;
}
