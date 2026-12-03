import { DEFAULT_LIST_BULLET, LIST_BULLETS } from '@/renderer/constants/renderer.constants';

export const getListMarker = (ordered: boolean, start: number, index: number, depth: number) =>
  ordered
    ? `${start + index}.`
    : (LIST_BULLETS[depth % LIST_BULLETS.length] ?? DEFAULT_LIST_BULLET);
