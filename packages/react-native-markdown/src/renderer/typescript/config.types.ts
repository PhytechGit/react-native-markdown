import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

import type { AlertKind, CodeHighlighter, Direction } from '@/core';
import type { CodeTheme, CodeTokenStyles } from '@/renderer/typescript/codeTheme.types';
import type {
  ComponentActionEvent,
  MarkdownComponent,
  MarkdownComponents,
} from '@/renderer/typescript/components.types';
import type { MarkdownRenderers } from '@/renderer/typescript/renderers.types';
import type { MarkdownStyleOverrides, MarkdownStyles } from '@/renderer/typescript/styles.types';
import type {
  ColorScheme,
  ColorSchemePreference,
  MarkdownTheme,
  MarkdownThemeOverride,
} from '@/renderer/typescript/theme.types';

export type DirectionMode = 'auto' | Direction;

export interface MarkdownTextProps {
  selectable: boolean;
  allowFontScaling: boolean;
  maxFontSizeMultiplier: number | undefined;
}

export interface MarkdownLabels {
  copy: string;
  copied: string;
  alerts: Record<AlertKind, string>;
}

export interface LinkPressInfo {
  title: string | null;
  text: string;
}

export type LinkPressHandler = (url: string, info: LinkPressInfo) => boolean | undefined;

export interface MarkdownCallbacks {
  onLinkPress?: LinkPressHandler;
  onLinkLongPress?: (url: string, info: LinkPressInfo) => void;
  onImagePress?: (url: string, alt: string) => void;
  onTaskToggle?: (taskIndex: number, checked: boolean) => void;
  onCodeCopy?: (code: string, language: string | null) => void;
  onComponentAction?: (event: ComponentActionEvent) => void;
  onAnchorPress?: (anchor: string) => void;
}

export interface MarkdownConfig extends MarkdownCallbacks {
  theme?: MarkdownThemeOverride;
  colorScheme?: ColorSchemePreference;
  styles?: MarkdownStyleOverrides;
  renderers?: MarkdownRenderers;
  components?: Readonly<Record<string, MarkdownComponent>>;
  direction?: DirectionMode;
  selectable?: boolean;
  labels?: Partial<Omit<MarkdownLabels, 'alerts'>> & {
    alerts?: Partial<Record<AlertKind, string>>;
  };
  imageHeaders?: Readonly<Record<string, string>>;
  allowedImagePrefixes?: readonly string[];
  gfm?: boolean;
  breaks?: boolean;
  math?: boolean;
  highlighter?: CodeHighlighter | false;
  streaming?: boolean;
  streamingCaret?: boolean | string;
  allowFontScaling?: boolean;
  maxFontSizeMultiplier?: number;
  codeThemes?: Partial<Record<ColorScheme, CodeTheme>>;
}

export interface MarkdownProps extends MarkdownConfig {
  children: string;
  maxBlocks?: number;
  truncatedFooter?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export interface MarkdownProviderProps extends MarkdownConfig {
  children: ReactNode;
}

export interface MarkdownContextValue {
  theme: MarkdownTheme;
  styles: MarkdownStyles;
  codeTokenStyles: CodeTokenStyles;
  highlighter: CodeHighlighter | null;
  renderers: MarkdownRenderers;
  components: MarkdownComponents;
  directionMode: DirectionMode;
  textProps: MarkdownTextProps;
  isStreaming: boolean;
  labels: MarkdownLabels;
  imageHeaders: Readonly<Record<string, string>> | undefined;
  allowedImagePrefixes: readonly string[] | undefined;
  callbacks: MarkdownCallbacks;
}
