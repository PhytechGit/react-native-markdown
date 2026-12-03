import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { tokenizeInline } from '../inlineText.utils.ts';

describe('tokenizeInline', () => {
  it('splits text, code spans and links', () => {
    assert.deepEqual(tokenizeInline('Use `true`, see [Theme](/docs/api/theme).'), [
      { kind: 'text', text: 'Use ' },
      { kind: 'code', text: 'true' },
      { kind: 'text', text: ', see ' },
      { kind: 'link', text: 'Theme', href: '/docs/api/theme' },
      { kind: 'text', text: '.' },
    ]);
  });

  it('returns plain text as a single token', () => {
    assert.deepEqual(tokenizeInline('Plain'), [{ kind: 'text', text: 'Plain' }]);
    assert.deepEqual(tokenizeInline(''), []);
  });
});
