import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  average,
  countReusedBlocks,
  formatMs,
  getReplayPrefixes,
  pushSample,
} from '../telemetry.utils.ts';

describe('countReusedBlocks', () => {
  it('counts blocks that keep their identity at the same position', () => {
    const first = { id: 1 };
    const second = { id: 2 };
    assert.equal(countReusedBlocks([first, second], [first, { id: 2 }, { id: 3 }]), 1);
    assert.equal(countReusedBlocks([], [first]), 0);
  });
});

describe('pushSample', () => {
  it('keeps only the latest samples', () => {
    assert.deepEqual(pushSample([1, 2, 3], 4, 3), [2, 3, 4]);
    assert.deepEqual(pushSample([], 1, 3), [1]);
  });
});

describe('average', () => {
  it('averages samples and handles an empty list', () => {
    assert.equal(average([1, 2, 3]), 2);
    assert.equal(average([]), 0);
  });
});

describe('formatMs', () => {
  it('formats with fixed decimals', () => {
    assert.equal(formatMs(0.04567, 3), '0.046');
  });
});

describe('getReplayPrefixes', () => {
  it('grows by the step and ends with the full text', () => {
    assert.deepEqual(getReplayPrefixes('abcdefg', 3), ['abc', 'abcdef', 'abcdefg']);
  });

  it('returns the text alone when it is shorter than a step', () => {
    assert.deepEqual(getReplayPrefixes('ab', 3), ['ab']);
  });
});
