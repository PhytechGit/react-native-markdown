import { StyleSheet } from 'react-native';

import type { HeadingDepth } from '@/core';
import type { MarkdownStyleOverrides, MarkdownStyles } from '@/renderer/typescript/styles.types';
import type { MarkdownTheme } from '@/renderer/typescript/theme.types';

const lineHeight = (fontSize: number, ratio: number) => Math.round(fontSize * ratio);

const buildHeading = (theme: MarkdownTheme, depth: HeadingDepth) => {
  const { typography, colors } = theme;
  const fontSize = typography.headingSizes[depth];
  return {
    fontFamily: typography.fontFamily,
    fontSize,
    lineHeight: lineHeight(fontSize, typography.headingLineHeightRatio),
    fontWeight: typography.headingWeight,
    color: depth === 6 ? colors.textMuted : colors.heading,
  };
};

export const buildStyles = (theme: MarkdownTheme): MarkdownStyles => {
  const { colors, typography, spacing, radii, layout, code } = theme;
  const bodyLineHeight = lineHeight(typography.fontSize, typography.lineHeightRatio);
  const bodyText = {
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSize,
    lineHeight: bodyLineHeight,
    fontWeight: typography.regularWeight,
    color: colors.text,
  };

  return StyleSheet.create<MarkdownStyles>({
    root: { gap: layout.blockSpacing },
    paragraph: bodyText,
    paragraphGroup: { gap: spacing.sm },
    heading1: buildHeading(theme, 1),
    heading2: buildHeading(theme, 2),
    heading3: buildHeading(theme, 3),
    heading4: buildHeading(theme, 4),
    heading5: buildHeading(theme, 5),
    heading6: buildHeading(theme, 6),
    strong: { fontWeight: typography.strongWeight },
    emphasis: { fontStyle: 'italic' },
    delete: { textDecorationLine: 'line-through', color: colors.textMuted },
    inlineCode: {
      fontFamily: typography.monoFontFamily,
      fontSize: typography.codeFontSize,
      color: colors.codeText,
      backgroundColor: colors.inlineCodeBackground,
    },
    link: { color: colors.link, textDecorationLine: 'none' },
    blockquote: {
      flexDirection: 'row',
      gap: spacing.md,
    },
    blockquoteBar: {
      width: layout.blockquoteBorderWidth,
      borderRadius: layout.blockquoteBorderWidth,
      backgroundColor: colors.blockquoteBorder,
    },
    blockquoteContent: {
      flex: 1,
      gap: spacing.sm,
    },
    list: { gap: layout.listItemSpacing },
    listItem: { flexDirection: 'row', gap: spacing.xs },
    listMarkerBox: {
      width: layout.listMarkerWidth,
      alignItems: 'flex-start',
    },
    listMarker: {
      ...bodyText,
      color: colors.textMuted,
    },
    listItemContent: { flex: 1, gap: layout.listItemSpacing },
    taskCheckbox: {
      width: layout.checkboxSize,
      height: layout.checkboxSize,
      marginTop: (bodyLineHeight - layout.checkboxSize) / 2,
      borderRadius: radii.sm,
      borderWidth: 1.5,
      borderColor: colors.blockquoteBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },
    taskCheckboxChecked: {
      backgroundColor: colors.accent,
      borderColor: colors.accent,
    },
    taskCheckmark: {
      color: colors.accentContrast,
      fontSize: layout.checkboxSize - 5,
      lineHeight: layout.checkboxSize - 2,
      fontWeight: typography.strongWeight,
    },
    codeBlock: {
      backgroundColor: code.background,
      borderRadius: radii.md,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.border,
      overflow: 'hidden',
    },
    codeBlockHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.border,
    },
    codeBlockLanguage: {
      fontFamily: typography.monoFontFamily,
      fontSize: typography.smallFontSize,
      color: code.muted,
    },
    codeBlockCopyButton: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xxs,
      borderRadius: radii.sm,
    },
    codeBlockCopyText: {
      fontSize: typography.smallFontSize,
      color: code.muted,
    },
    codeBlockContent: { padding: spacing.md },
    codeBlockText: {
      fontFamily: typography.monoFontFamily,
      fontSize: typography.codeFontSize,
      lineHeight: lineHeight(typography.codeFontSize, typography.lineHeightRatio),
      color: code.foreground,
    },
    table: {
      borderRadius: radii.md,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.border,
      overflow: 'hidden',
    },
    tableRow: {
      flexDirection: 'row',
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors.border,
    },
    tableHeaderRow: {
      flexDirection: 'row',
      backgroundColor: colors.surfaceStrong,
    },
    tableStripedRow: { backgroundColor: colors.tableStripe },
    tableCell: {
      paddingHorizontal: layout.tableCellPaddingX,
      paddingVertical: layout.tableCellPaddingY,
      justifyContent: 'center',
    },
    tableCellText: { ...bodyText, fontSize: typography.fontSize - 1 },
    tableHeaderCellText: {
      ...bodyText,
      fontSize: typography.fontSize - 1,
      fontWeight: typography.strongWeight,
      color: colors.heading,
    },
    thematicBreak: {
      height: StyleSheet.hairlineWidth,
      backgroundColor: colors.border,
      marginVertical: spacing.sm,
    },
    image: {
      maxWidth: '100%',
      borderRadius: radii.md,
    },
    imagePlaceholder: {
      height: layout.imagePlaceholderHeight,
      borderRadius: radii.md,
      backgroundColor: colors.placeholder,
    },
    imageFallback: {
      padding: spacing.md,
      borderRadius: radii.md,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    imageFallbackText: {
      fontSize: typography.smallFontSize,
      color: colors.textMuted,
    },
    alert: {
      flexDirection: 'row',
      gap: spacing.md,
    },
    alertBar: {
      width: layout.blockquoteBorderWidth,
      borderRadius: layout.blockquoteBorderWidth,
    },
    alertContent: {
      flex: 1,
      gap: spacing.xs,
    },
    alertTitle: {
      ...bodyText,
      fontWeight: typography.strongWeight,
    },
    inlineMath: {
      fontFamily: typography.mathFontFamily,
      fontSize: typography.fontSize + 1,
    },
    mathBlock: {
      alignItems: 'center',
      paddingVertical: spacing.xs,
    },
    mathBlockText: {
      fontFamily: typography.mathFontFamily,
      fontSize: typography.fontSize + 3,
      lineHeight: lineHeight(typography.fontSize + 3, typography.lineHeightRatio),
      color: colors.heading,
    },
    footnoteReference: {
      color: colors.link,
    },
    footnotes: {
      gap: spacing.xs,
      paddingTop: spacing.md,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors.border,
    },
    footnoteItem: {
      flexDirection: 'row',
      gap: spacing.xs,
    },
    footnoteLabel: {
      ...bodyText,
      fontSize: typography.smallFontSize,
      color: colors.textMuted,
      minWidth: layout.listMarkerWidth,
    },
    footnoteContent: {
      flex: 1,
    },
    componentPlaceholder: {
      height: layout.componentPlaceholderHeight,
      borderRadius: radii.lg,
      backgroundColor: colors.placeholder,
    },
  });
};

export const mergeStyles = (
  base: MarkdownStyles,
  overrides: MarkdownStyleOverrides | undefined,
): MarkdownStyles => {
  if (!overrides) {
    return base;
  }
  const merged: MarkdownStyles = { ...base };
  for (const key of Object.keys(overrides) as (keyof MarkdownStyles)[]) {
    const override = overrides[key];
    if (override) {
      Object.assign(merged, { [key]: StyleSheet.flatten([base[key], override]) });
    }
  }
  return merged;
};
