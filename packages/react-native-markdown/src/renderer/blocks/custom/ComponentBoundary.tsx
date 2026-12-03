import { Component, type ReactNode } from 'react';

interface ComponentBoundaryProps {
  fallback: ReactNode;
  resetKey: string;
  children: ReactNode;
}

interface ComponentBoundaryState {
  hasError: boolean;
  failedKey: string | null;
}

export class ComponentBoundary extends Component<ComponentBoundaryProps, ComponentBoundaryState> {
  state: ComponentBoundaryState = { hasError: false, failedKey: null };

  static getDerivedStateFromError(): Partial<ComponentBoundaryState> {
    return { hasError: true };
  }

  static getDerivedStateFromProps(
    props: ComponentBoundaryProps,
    state: ComponentBoundaryState,
  ): Partial<ComponentBoundaryState> | null {
    if (state.hasError && state.failedKey === null) {
      return { failedKey: props.resetKey };
    }
    if (state.hasError && state.failedKey !== props.resetKey) {
      return { hasError: false, failedKey: null };
    }
    return null;
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}
