import type { ColorScheme, MarkdownConfig } from '@phytech/react-native-markdown';

export interface MarkdownViewProps extends MarkdownConfig {
  source: string;
  scheme?: ColorScheme;
}

export interface MarkdownExampleProps {
  source: string;
  rtl?: boolean;
  streaming?: boolean;
  dark?: boolean;
  light?: boolean;
  children?: React.ReactNode;
}

export interface LoopingStream {
  text: string;
  isStreaming: boolean;
  restart: () => void;
}
