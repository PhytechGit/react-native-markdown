import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { decodeSource, encodeSource, getPlaygroundUrl } from '../shareSource.utils.ts';

describe('encodeSource / decodeSource', () => {
  it('round-trips Unicode Markdown through a URL-safe string', () => {
    const source = '# שלום **world** 🚀\n\n| a | b |\n$x^2$ / ? & =';
    const encoded = encodeSource(source);
    assert.match(encoded, /^[\w-]+$/);
    assert.equal(decodeSource(encoded), source);
  });

  it('returns null for missing or invalid input', () => {
    assert.equal(decodeSource(null), null);
    assert.equal(decodeSource(''), null);
    assert.equal(decodeSource('%%%'), null);
  });
});

describe('getPlaygroundUrl', () => {
  it('builds a playground link with the encoded source', () => {
    assert.equal(getPlaygroundUrl('# Hi'), `/playground?source=${encodeSource('# Hi')}`);
  });
});
