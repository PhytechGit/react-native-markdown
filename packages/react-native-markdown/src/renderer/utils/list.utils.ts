import type { Direction } from '@/core';
import {
  DEFAULT_LIST_BULLET,
  LIST_BULLETS,
  ORDERED_MARKER_SUFFIX,
} from '@/renderer/constants/renderer.constants';

export const getListMarker = (
  ordered: boolean,
  start: number,
  index: number,
  depth: number,
  direction: Direction,
) =>
  ordered
    ? `${start + index}${ORDERED_MARKER_SUFFIX[direction]}`
    : (LIST_BULLETS[depth % LIST_BULLETS.length] ?? DEFAULT_LIST_BULLET);
