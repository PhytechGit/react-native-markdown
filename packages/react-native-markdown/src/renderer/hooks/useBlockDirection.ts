import { useContext } from 'react';

import type { Direction } from '@/core';
import { DirectionContext } from '@/renderer/context/markdown.context';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import { resolveDirection } from '@/renderer/utils/direction.utils';

export const useBlockDirection = (detected: Direction | null): Direction => {
  const { directionMode } = useMarkdownContext();
  const inherited = useContext(DirectionContext);
  return resolveDirection(directionMode, detected, inherited);
};
