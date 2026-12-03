import type { AnchorGlobal } from '@/renderer/typescript/anchor.types';

export const scrollToAnchor = (anchor: string) => {
  (globalThis as AnchorGlobal).document
    ?.getElementById(anchor)
    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
