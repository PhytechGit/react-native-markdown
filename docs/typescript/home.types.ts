import type { HighlightKind } from '@phytech/react-native-markdown';

export interface SpecimenContent {
  id: string;
  title: string;
  description: string;
  source: string;
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface SyntaxVariant {
  id: string;
  label: string;
  hint: string;
  source: string;
}

export interface BenchmarkRow {
  size: string;
  incrementalMs: number;
  fullMs: number;
}

export interface AgentFile {
  path: string;
  description: string;
  href: string;
}

export interface TerminalLine {
  id: string;
  text: string;
}

export type PackageManager = 'pnpm' | 'npm' | 'yarn' | 'bun';

export type TokenClassMap = Record<HighlightKind, string>;
