import type { MarkdownCallbacks } from '@/renderer/typescript/config.types';

export type CallbackKey = keyof MarkdownCallbacks;

export type Callback<Key extends CallbackKey> = NonNullable<MarkdownCallbacks[Key]>;

export interface CallbacksRef {
  readonly current: MarkdownCallbacks;
}
