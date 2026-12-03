import type {
  ComparisonColumn,
  FeatureCell,
  FeatureRow,
  FeatureStatus,
} from '@/typescript/comparison.types';

export const COMPARISON_COLUMNS: readonly ComparisonColumn[] = [
  { id: 'ours', prefix: '@phytech/react-native-', name: 'markdown' },
  { id: 'display', prefix: 'react-native-', name: 'markdown-display' },
  { id: 'renderer', prefix: 'react-native-', name: 'markdown-renderer' },
  { id: 'marked', prefix: 'react-native-', name: 'marked' },
  { id: 'enriched', prefix: 'react-native-', name: 'enriched-markdown' },
];

export const FEATURE_STATUS_LABELS: Record<FeatureStatus, string> = {
  yes: 'Built in',
  partial: 'With plugins or extra work',
  no: 'Not supported',
  unknown: 'Not documented',
  info: '',
};

export const FEATURE_STATUS_SYMBOLS: Record<FeatureStatus, string> = {
  yes: '✓',
  partial: '~',
  no: '✗',
  unknown: 'Not documented',
  info: '',
};

export const LEGEND_STATUSES: readonly FeatureStatus[] = ['yes', 'partial', 'no', 'unknown'];

const yes = (text?: string): FeatureCell => ({ status: 'yes', text });
const partial = (text?: string): FeatureCell => ({ status: 'partial', text });
const no = (text?: string): FeatureCell => ({ status: 'no', text });
const info = (text: string): FeatureCell => ({ status: 'info', text });
const UNKNOWN: FeatureCell = { status: 'unknown' };
const PLUGINS = partial('markdown-it plugins');

export const FEATURE_MATRIX: readonly FeatureRow[] = [
  {
    label: 'Latest release',
    cells: {
      ours: info('0.1.0'),
      display: info('7.0.2, Dec 2023'),
      renderer: info('4.1.1, Mar 2026'),
      marked: info('8.3.4, Nov 2026'),
      enriched: info('1.2.0, Nov 2026'),
    },
  },
  {
    label: 'Parser',
    cells: {
      ours: info('marked + own AST'),
      display: info('markdown-it 10'),
      renderer: info('markdown-it 14'),
      marked: info('marked'),
      enriched: info('md4c, native'),
    },
  },
  {
    label: 'Pure JS, no native code',
    cells: {
      ours: yes(),
      display: yes(),
      renderer: yes(),
      marked: partial('Needs react-native-svg'),
      enriched: no('Native module'),
    },
  },
  {
    label: 'Runs in Expo Go',
    cells: {
      ours: yes(),
      display: yes(),
      renderer: yes(),
      marked: yes(),
      enriched: no('Dev build'),
    },
  },
  {
    label: 'Old Architecture',
    cells: {
      ours: yes(),
      display: yes(),
      renderer: yes(),
      marked: yes(),
      enriched: no('New Arch only'),
    },
  },
  {
    label: 'Web',
    cells: {
      ours: yes('react-native-web'),
      display: UNKNOWN,
      renderer: UNKNOWN,
      marked: UNKNOWN,
      enriched: yes('WebAssembly'),
    },
  },
  {
    label: 'Streaming for AI chat',
    cells: {
      ours: yes('Incremental + repair'),
      display: UNKNOWN,
      renderer: UNKNOWN,
      marked: UNKNOWN,
      enriched: yes(),
    },
  },
  {
    label: 'Right-to-left text',
    cells: {
      ours: yes('Per block'),
      display: UNKNOWN,
      renderer: UNKNOWN,
      marked: UNKNOWN,
      enriched: yes(),
    },
  },
  {
    label: 'GFM tables',
    cells: {
      ours: yes('Aligned, scrollable'),
      display: yes(),
      renderer: yes(),
      marked: yes(),
      enriched: yes(),
    },
  },
  {
    label: 'React components in content',
    cells: {
      ours: yes('Fence, directive, tag'),
      display: PLUGINS,
      renderer: PLUGINS,
      marked: yes('JSX-style tags'),
      enriched: UNKNOWN,
    },
  },
  {
    label: 'Syntax highlighting',
    cells: {
      ours: yes('18 languages'),
      display: UNKNOWN,
      renderer: UNKNOWN,
      marked: partial('Custom renderer'),
      enriched: yes('tree-sitter'),
    },
  },
  {
    label: 'Math',
    cells: {
      ours: yes('LaTeX to Unicode'),
      display: PLUGINS,
      renderer: PLUGINS,
      marked: partial('Custom tokenizer'),
      enriched: yes('Typeset'),
    },
  },
  {
    label: 'Alerts and footnotes',
    cells: { ours: yes(), display: PLUGINS, renderer: PLUGINS, marked: UNKNOWN, enriched: UNKNOWN },
  },
  {
    label: 'Preview of the first blocks',
    cells: {
      ours: yes('maxBlocks'),
      display: yes('maxTopLevelChildren'),
      renderer: yes('maxTopLevelChildren'),
      marked: UNKNOWN,
      enriched: UNKNOWN,
    },
  },
  {
    label: 'Image URL allowlist',
    cells: {
      ours: yes('allowedImagePrefixes'),
      display: yes('allowedImageHandlers'),
      renderer: yes('allowedImageHandlers'),
      marked: UNKNOWN,
      enriched: UNKNOWN,
    },
  },
  {
    label: 'Maintained',
    cells: {
      ours: yes(),
      display: no('README says no longer'),
      renderer: yes(),
      marked: yes(),
      enriched: yes(),
    },
  },
];
