import type { ComponentType, ReactNode } from 'react';

import type { Direction } from '@/core';
import type { MarkdownTheme } from '@/renderer/typescript/theme.types';

export type ComponentInputSource = 'fence' | 'directive' | 'tag';

export interface ComponentInput {
  name: string;
  source: ComponentInputSource;
  content: string;
  attributes: Record<string, string>;
  meta: string | null;
}

export interface ComponentActionEvent {
  component: string;
  action: string;
  payload?: unknown;
}

export interface ComponentRenderProps<Props> {
  props: Props;
  theme: MarkdownTheme;
  direction: Direction;
  children: ReactNode;
  onAction: (action: string, payload?: unknown) => void;
}

export interface ComponentPlaceholderProps {
  name: string;
  theme: MarkdownTheme;
}

export interface MarkdownComponentDefinition<Props> {
  parse?: (input: ComponentInput) => Props;
  render: ComponentType<ComponentRenderProps<Props>>;
  placeholder?: ComponentType<ComponentPlaceholderProps>;
}

export interface MarkdownComponent {
  readonly parse: (input: ComponentInput) => unknown;
  readonly Render: ComponentType<ComponentRenderProps<unknown>>;
  readonly Placeholder: ComponentType<ComponentPlaceholderProps> | undefined;
}

export type MarkdownComponents = Readonly<Record<string, MarkdownComponent>>;
