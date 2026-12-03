import { type ReactNode, useCallback } from 'react';

import type { Direction } from '@/core';
import { ComponentBoundary } from '@/renderer/blocks/custom/ComponentBoundary';
import { ComponentPlaceholder } from '@/renderer/blocks/custom/ComponentPlaceholder';
import { useMarkdownContext } from '@/renderer/hooks/useMarkdownContext';
import type { ComponentInput, MarkdownComponent } from '@/renderer/typescript/components.types';
import { parseComponentProps } from '@/renderer/utils/components.utils';

interface CustomComponentProps {
  component: MarkdownComponent;
  input: ComponentInput;
  isComplete: boolean;
  direction: Direction;
  fallback: ReactNode;
  children?: ReactNode;
}

export const CustomComponent = ({
  component,
  input,
  isComplete,
  direction,
  fallback,
  children = null,
}: CustomComponentProps) => {
  const { theme, callbacks, isStreaming } = useMarkdownContext();
  const { onComponentAction } = callbacks;
  const onAction = useCallback(
    (action: string, payload?: unknown) =>
      onComponentAction?.({ component: input.name, action, payload }),
    [input.name, onComponentAction],
  );

  if (!isComplete && isStreaming) {
    const { Placeholder } = component;
    return Placeholder ? <Placeholder name={input.name} theme={theme} /> : <ComponentPlaceholder />;
  }

  const result = parseComponentProps(component, input);
  if (!result.isValid) {
    return fallback;
  }

  const { Render } = component;
  return (
    <ComponentBoundary
      fallback={fallback}
      resetKey={input.content + JSON.stringify(input.attributes)}
    >
      <Render props={result.props} theme={theme} direction={direction} onAction={onAction}>
        {children}
      </Render>
    </ComponentBoundary>
  );
};
