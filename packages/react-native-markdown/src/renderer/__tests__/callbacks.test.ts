import type { MarkdownCallbacks } from '@/renderer/typescript/config.types';
import { createStableCallbacks, getProvidedCallbackKeys } from '@/renderer/utils/callbacks.utils';

describe('callbacks utils', () => {
  it('lists only the provided callbacks', () => {
    expect(getProvidedCallbackKeys({ onCodeCopy: jest.fn(), onLinkPress: jest.fn() })).toBe(
      'onLinkPress,onCodeCopy',
    );
    expect(getProvidedCallbackKeys({})).toBe('');
  });

  it('forwards to the latest callbacks and omits missing ones', () => {
    const first = jest.fn();
    const second = jest.fn();
    const latest: { current: MarkdownCallbacks } = { current: { onCodeCopy: first } };
    const stable = createStableCallbacks(latest, getProvidedCallbackKeys(latest.current));

    latest.current = { onCodeCopy: second };
    stable.onCodeCopy?.('code', 'ts');

    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledWith('code', 'ts');
    expect(stable.onLinkPress).toBeUndefined();
  });
});
