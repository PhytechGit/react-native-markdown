export type ImageSizeState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'loaded'; width: number; height: number };
