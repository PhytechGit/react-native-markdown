import { useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';

import { highlightCode } from '@/core';
import { MarkdownConfigContext } from '@/renderer/context/markdown.context';
import { useDeepStable } from '@/renderer/hooks/useDeepStable';
import { useParsedDocument } from '@/renderer/hooks/useParsedDocument';
import { useStableCallbacks } from '@/renderer/hooks/useStableCallbacks';
import { buildCodeTokenStyles } from '@/renderer/theme/buildCodeTokenStyles';
import { buildStyles, mergeStyles } from '@/renderer/theme/buildStyles';
import { resolveTheme } from '@/renderer/theme/createTheme';
import type { MarkdownConfig, MarkdownContextValue } from '@/renderer/typescript/config.types';
import { withStreamingCaret } from '@/renderer/utils/caret.utils';
import { getComponentTagNames, normalizeComponents } from '@/renderer/utils/components.utils';
import {
  mergeConfig,
  mergeLabels,
  resolveCaret,
  resolveColorScheme,
} from '@/renderer/utils/config.utils';
import { getFallbackDirection, resolveDirection } from '@/renderer/utils/direction.utils';
import { getFootnoteNumbers } from '@/renderer/utils/footnotes.utils';

export const useMarkdownSetup = (source: string, props: MarkdownConfig) => {
  const config = mergeConfig(useContext(MarkdownConfigContext), props);
  const colorScheme = resolveColorScheme(config.colorScheme, useColorScheme());
  const directionMode = config.direction ?? 'auto';
  const isStreaming = config.streaming ?? false;
  const { gfm, breaks, math, highlighter: highlighterOption, streamingCaret } = config;
  const { selectable = false, allowFontScaling = true, maxFontSizeMultiplier } = config;
  const themeOverride = useDeepStable(config.theme);
  const styleOverrides = useDeepStable(config.styles);
  const rawComponents = useDeepStable(config.components);
  const rawRenderers = useDeepStable(config.renderers);
  const labelOverrides = useDeepStable(config.labels);
  const imageHeaders = useDeepStable(config.imageHeaders);
  const allowedImagePrefixes = useDeepStable(config.allowedImagePrefixes);
  const codeThemes = useDeepStable(config.codeThemes);
  const highlighter = highlighterOption === false ? null : (highlighterOption ?? highlightCode);

  const theme = useMemo(
    () => resolveTheme(colorScheme, themeOverride, codeThemes),
    [colorScheme, themeOverride, codeThemes],
  );
  const styles = useMemo(
    () => mergeStyles(buildStyles(theme), styleOverrides),
    [theme, styleOverrides],
  );
  const codeTokenStyles = useMemo(() => buildCodeTokenStyles(theme.code), [theme.code]);
  const components = useMemo(() => normalizeComponents(rawComponents), [rawComponents]);
  const componentNames = useDeepStable(getComponentTagNames(rawComponents));
  const labels = useMemo(() => mergeLabels(labelOverrides), [labelOverrides]);
  const renderers = useMemo(() => rawRenderers ?? {}, [rawRenderers]);
  const callbacks = useStableCallbacks(config);

  const parseOptions = useMemo(
    () => ({ gfm, breaks, math, componentNames }),
    [gfm, breaks, math, componentNames],
  );
  const document = useParsedDocument(source, parseOptions, isStreaming);
  const caret = resolveCaret(isStreaming, streamingCaret);
  const blocks = useMemo(
    () => withStreamingCaret(document.blocks, caret),
    [document.blocks, caret],
  );
  const footnoteNumbers = useMemo(
    () => getFootnoteNumbers(document.footnotes),
    [document.footnotes],
  );
  const textProps = useMemo(
    () => ({ selectable, allowFontScaling, maxFontSizeMultiplier }),
    [selectable, allowFontScaling, maxFontSizeMultiplier],
  );

  const value = useMemo<MarkdownContextValue>(
    () => ({
      theme,
      styles,
      codeTokenStyles,
      highlighter,
      renderers,
      components,
      directionMode,
      textProps,
      isStreaming,
      labels,
      imageHeaders,
      allowedImagePrefixes,
      callbacks,
    }),
    [
      theme,
      styles,
      codeTokenStyles,
      highlighter,
      renderers,
      components,
      directionMode,
      textProps,
      isStreaming,
      labels,
      imageHeaders,
      allowedImagePrefixes,
      callbacks,
    ],
  );

  const documentDirection = resolveDirection(
    directionMode,
    document.direction,
    getFallbackDirection(),
  );

  return { blocks, footnotes: document.footnotes, footnoteNumbers, value, documentDirection };
};
