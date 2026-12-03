import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import type {
  ComparisonColumn,
  FeatureRow,
  FeatureStatus,
} from '../../typescript/comparison.types.ts';
import { featureMatrixToMarkdown, formatFeatureCell } from '../comparison.utils.ts';

const SYMBOLS: Record<FeatureStatus, string> = {
  yes: '✓',
  partial: '~',
  no: '✗',
  unknown: 'Not documented',
  info: '',
};

describe('formatFeatureCell', () => {
  it('joins the symbol and the text, skipping empty parts', () => {
    assert.equal(formatFeatureCell({ status: 'yes', text: 'Per block' }, SYMBOLS), '✓ Per block');
    assert.equal(formatFeatureCell({ status: 'info', text: '0.1.0' }, SYMBOLS), '0.1.0');
    assert.equal(formatFeatureCell({ status: 'unknown' }, SYMBOLS), 'Not documented');
  });
});

describe('featureMatrixToMarkdown', () => {
  it('builds a Markdown table with one column per library', () => {
    const columns: ComparisonColumn[] = [
      { id: 'ours', prefix: '@x/', name: 'a' },
      { id: 'display', prefix: '', name: 'b' },
    ];
    const rows: FeatureRow[] = [
      {
        label: 'Web',
        cells: {
          ours: { status: 'yes' },
          display: { status: 'no' },
          renderer: { status: 'unknown' },
          marked: { status: 'unknown' },
          enriched: { status: 'unknown' },
        },
      },
    ];
    assert.equal(
      featureMatrixToMarkdown(columns, rows, SYMBOLS),
      '| | @x/a | b |\n| --- | --- | --- |\n| Web | ✓ | ✗ |',
    );
  });
});
