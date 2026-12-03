export type ComparisonLibrary = 'ours' | 'display' | 'renderer' | 'marked' | 'enriched';

export type FeatureStatus = 'yes' | 'partial' | 'no' | 'unknown' | 'info';

export interface FeatureCell {
  status: FeatureStatus;
  text?: string;
}

export interface FeatureRow {
  label: string;
  cells: Record<ComparisonLibrary, FeatureCell>;
}

export interface ComparisonColumn {
  id: ComparisonLibrary;
  prefix: string;
  name: string;
}
