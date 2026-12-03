import type { StyledHighlightKind } from '@/core';

export type CodeStyleGroups = Record<StyledHighlightKind, StyledHighlightKind | null>;

export interface CodeSegment {
  kind: StyledHighlightKind | null;
  content: string;
}
