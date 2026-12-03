import { createContext } from 'react';

import type { Direction } from '@/core';
import type { MarkdownConfig, MarkdownContextValue } from '@/renderer/typescript/config.types';
import type { NodeRenderers } from '@/renderer/typescript/nodeRenderers.types';

export const MarkdownConfigContext = createContext<MarkdownConfig>({});

export const MarkdownRenderContext = createContext<MarkdownContextValue | null>(null);

export const DirectionContext = createContext<Direction>('ltr');

export const NodeRenderersContext = createContext<NodeRenderers | null>(null);

export const FootnotesContext = createContext<ReadonlyMap<string, number>>(new Map());
