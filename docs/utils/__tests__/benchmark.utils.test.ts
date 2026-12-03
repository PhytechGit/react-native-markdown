import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { formatBenchmarkValue, formatSlowdown, toBarPercent } from '../benchmark.utils.ts';

describe('toBarPercent', () => {
  it('scales against the max and keeps a minimum width', () => {
    assert.equal(toBarPercent(5, 10, 1), 50);
    assert.equal(toBarPercent(0.01, 100, 1), 1);
    assert.equal(toBarPercent(3, 0, 1), 1);
  });
});

describe('formatBenchmarkValue', () => {
  it('formats milliseconds by size and components with separators', () => {
    assert.equal(formatBenchmarkValue(0.62, 'ms'), '0.62 ms');
    assert.equal(formatBenchmarkValue(14, 'ms'), '14.0 ms');
    assert.equal(formatBenchmarkValue(1959, 'components'), '1,959');
  });
});

describe('formatSlowdown', () => {
  it('hides small ratios and rounds large ones', () => {
    assert.equal(formatSlowdown(2.13, 2.1, 1.1, 10), null);
    assert.equal(formatSlowdown(3, 2, 1.1, 10), '1.5×');
    assert.equal(formatSlowdown(16.1, 0.62, 1.1, 10), '26×');
  });
});
