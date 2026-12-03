import { CALLBACK_KEYS, CALLBACK_KEYS_SEPARATOR } from '@/renderer/constants/renderer.constants';
import type { Callback, CallbackKey, CallbacksRef } from '@/renderer/typescript/callbacks.types';
import type { MarkdownCallbacks } from '@/renderer/typescript/config.types';

export const getProvidedCallbackKeys = (callbacks: MarkdownCallbacks): string =>
  CALLBACK_KEYS.filter((key) => callbacks[key]).join(CALLBACK_KEYS_SEPARATOR);

const forwardTo = <Key extends CallbackKey>(latest: CallbacksRef, key: Key): Callback<Key> =>
  ((...args: Parameters<Callback<Key>>) =>
    (latest.current[key] as ((...params: Parameters<Callback<Key>>) => unknown) | undefined)?.(
      ...args,
    )) as Callback<Key>;

export const createStableCallbacks = (
  latest: CallbacksRef,
  providedKeys: string,
): MarkdownCallbacks => {
  const provided = new Set(providedKeys.split(CALLBACK_KEYS_SEPARATOR));
  return Object.fromEntries(
    CALLBACK_KEYS.filter((key) => provided.has(key)).map((key) => [key, forwardTo(latest, key)]),
  );
};
