import type { ComponentType } from 'react';

import type { CodeNode, ComponentNode } from '@/core';
import { DEFAULT_FENCE_COMPONENT_CONTENT } from '@/renderer/constants/renderer.constants';
import type {
  ComponentInput,
  ComponentRenderProps,
  MarkdownComponent,
  MarkdownComponentDefinition,
  MarkdownComponents,
} from '@/renderer/typescript/components.types';

const tryParseJson = (value: string): unknown => {
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
};

export const parseDefaultProps = (input: ComponentInput): Record<string, unknown> => {
  if (input.source === 'fence') {
    const parsed: unknown = JSON.parse(input.content.trim() || DEFAULT_FENCE_COMPONENT_CONTENT);
    return typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : { value: parsed };
  }
  return Object.fromEntries(
    Object.entries(input.attributes).map(([key, value]) => [key, tryParseJson(value)]),
  );
};

export const defineComponent = <Props>(
  definition: MarkdownComponentDefinition<Props>,
): MarkdownComponent => ({
  parse: definition.parse ?? parseDefaultProps,
  // Props are produced by this definition's own parse, so widening render to unknown is safe.
  Render: definition.render as ComponentType<ComponentRenderProps<unknown>>,
  Placeholder: definition.placeholder,
});

export const normalizeComponentName = (name: string) => name.toLowerCase();

export const normalizeComponents = (
  components: Readonly<Record<string, MarkdownComponent>> | undefined,
): MarkdownComponents =>
  Object.fromEntries(
    Object.entries(components ?? {}).map(([name, component]) => [
      normalizeComponentName(name),
      component,
    ]),
  );

export const findComponent = (components: MarkdownComponents, name: string | null) =>
  name ? components[normalizeComponentName(name)] : undefined;

export const getComponentTagNames = (
  components: Readonly<Record<string, MarkdownComponent>> | undefined,
): string[] =>
  Object.keys(components ?? {}).map((name) => name.charAt(0).toUpperCase() + name.slice(1));

export type ComponentParseResult = { isValid: true; props: unknown } | { isValid: false };

export const parseComponentProps = (
  component: MarkdownComponent,
  input: ComponentInput,
): ComponentParseResult => {
  try {
    return { isValid: true, props: component.parse(input) };
  } catch {
    return { isValid: false };
  }
};

export const toFenceInput = (node: CodeNode): ComponentInput => ({
  name: node.lang ?? '',
  source: 'fence',
  content: node.value,
  attributes: {},
  meta: node.meta,
});

export const toComponentInput = (node: ComponentNode): ComponentInput => ({
  name: node.name,
  source: node.source,
  content: node.content,
  attributes: node.attributes,
  meta: null,
});
