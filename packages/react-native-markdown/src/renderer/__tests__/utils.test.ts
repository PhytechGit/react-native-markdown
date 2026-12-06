import { parseMarkdown, type TableCell, type TableNode } from '@/core';
import { RTL_MARK } from '@/renderer/constants/renderer.constants';
import { DARK_THEME, LIGHT_THEME } from '@/renderer/constants/theme.constants';
import { createTheme } from '@/renderer/theme/createTheme';
import {
  defineComponent,
  findComponent,
  getComponentTagNames,
  normalizeComponents,
  parseComponentProps,
  parseDefaultProps,
} from '@/renderer/utils/components.utils';
import { mergeConfig, resolveColorScheme } from '@/renderer/utils/config.utils';
import { resolveDirection } from '@/renderer/utils/direction.utils';
import { isImageAllowed } from '@/renderer/utils/image.utils';
import { splitInlineByImages } from '@/renderer/utils/inline.utils';
import { getListMarker } from '@/renderer/utils/list.utils';
import { limitBlocks } from '@/renderer/utils/preview.utils';
import {
  estimateCellWidth,
  estimateColumnWidths,
  fitColumnWidths,
} from '@/renderer/utils/table.utils';

const Noop = () => null;

describe('createTheme', () => {
  it('deep merges overrides without touching the base', () => {
    const theme = createTheme({ colors: { link: 'red' }, layout: { blockSpacing: 20 } });
    expect(theme.colors.link).toBe('red');
    expect(theme.colors.text).toBe(LIGHT_THEME.colors.text);
    expect(theme.layout.blockSpacing).toBe(20);
    expect(LIGHT_THEME.colors.link).not.toBe('red');
  });

  it('merges onto a given base theme', () => {
    expect(createTheme({ colors: { link: 'red' } }, DARK_THEME).colors.text).toBe(
      DARK_THEME.colors.text,
    );
  });
});

describe('config utils', () => {
  it('ignores undefined overrides', () => {
    expect(
      mergeConfig({ selectable: true, gfm: false }, { selectable: undefined, gfm: true }),
    ).toEqual({
      selectable: true,
      gfm: true,
    });
  });

  it('resolves the color scheme preference', () => {
    expect(resolveColorScheme('auto', 'dark')).toBe('dark');
    expect(resolveColorScheme(undefined, null)).toBe('light');
    expect(resolveColorScheme('light', 'dark')).toBe('light');
  });
});

describe('resolveDirection', () => {
  it('prefers forced mode, then detected, then inherited', () => {
    expect(resolveDirection('rtl', 'ltr', 'ltr')).toBe('rtl');
    expect(resolveDirection('auto', 'rtl', 'ltr')).toBe('rtl');
    expect(resolveDirection('auto', null, 'rtl')).toBe('rtl');
  });
});

describe('getListMarker', () => {
  it('numbers ordered lists from start and cycles bullets by depth', () => {
    expect(getListMarker(true, 3, 1, 0, 'ltr')).toBe('4.');
    expect([0, 1, 2, 3].map((depth) => getListMarker(false, 1, 0, depth, 'ltr'))).toEqual([
      '•',
      '◦',
      '▪',
      '•',
    ]);
  });

  it('keeps the ordered marker period on the text side in right-to-left items', () => {
    expect(getListMarker(true, 1, 0, 0, 'rtl')).toBe(`1.${RTL_MARK}`);
    expect(getListMarker(false, 1, 0, 0, 'rtl')).toBe('•');
  });
});

describe('splitInlineByImages', () => {
  it('splits text runs around images and drops blank runs', () => {
    const [paragraph] = parseMarkdown(
      'before ![a](https://a.png) ![b](https://b.png) after',
    ).blocks;
    const segments = paragraph?.type === 'paragraph' ? splitInlineByImages(paragraph.children) : [];
    expect(segments.map((segment) => segment.kind)).toEqual(['text', 'image', 'image', 'text']);
  });
});

describe('table utils', () => {
  const [table] = parseMarkdown('| a | long header here |\n|-|-|\n| x | y |').blocks as TableNode[];

  it('estimates widths within the theme bounds', () => {
    const widths = estimateColumnWidths(table as TableNode, LIGHT_THEME);
    expect(widths[0]).toBe(LIGHT_THEME.layout.tableMinColumnWidth);
    expect(widths[1]).toBeGreaterThan(widths[0] ?? 0);
    expect(Math.max(...widths)).toBeLessThanOrEqual(LIGHT_THEME.layout.tableMaxColumnWidth);
  });

  it('estimates inline code with a monospace width', () => {
    const [codeTable] = parseMarkdown('| a | b |\n|-|-|\n| onLinkPress | `onLinkPress` |')
      .blocks as TableNode[];
    const [textCell, codeCell] = (codeTable as TableNode).rows[0] ?? [];
    const fontSize = LIGHT_THEME.typography.fontSize;
    expect(estimateCellWidth(codeCell as TableCell, fontSize)).toBeGreaterThan(
      estimateCellWidth(textCell as TableCell, fontSize),
    );
  });

  it('stretches columns to fill a wider container only', () => {
    expect(fitColumnWidths([100, 100], 300)).toEqual([150, 150]);
    expect(fitColumnWidths([100, 100], 150)).toEqual([100, 100]);
  });
});

describe('component utils', () => {
  it('parses fence JSON and attribute values by default', () => {
    expect(
      parseDefaultProps({
        name: 'c',
        source: 'fence',
        content: '{"a":1}',
        attributes: {},
        meta: null,
      }),
    ).toEqual({ a: 1 });
    expect(
      parseDefaultProps({
        name: 'c',
        source: 'directive',
        content: '',
        attributes: { n: '2', data: '[1]', title: 'Hi' },
        meta: null,
      }),
    ).toEqual({ n: 2, data: [1], title: 'Hi' });
  });

  it('reports invalid props instead of throwing', () => {
    const component = defineComponent({ render: Noop });
    expect(
      parseComponentProps(component, {
        name: 'c',
        source: 'fence',
        content: '{broken',
        attributes: {},
        meta: null,
      }),
    ).toEqual({ isValid: false });
  });

  it('finds components case-insensitively and derives tag names', () => {
    const raw = { barChart: defineComponent({ render: Noop }) };
    const components = normalizeComponents(raw);
    expect(findComponent(components, 'BarChart')).toBe(raw.barChart);
    expect(findComponent(components, null)).toBeUndefined();
    expect(getComponentTagNames(raw)).toEqual(['BarChart']);
  });
});

describe('isImageAllowed', () => {
  it('allows every url when no prefixes are given', () => {
    expect(isImageAllowed('javascript:alert(1)', undefined)).toBe(true);
  });

  it('matches prefixes case-insensitively and ignores surrounding spaces', () => {
    const prefixes = ['https://cdn.example.com/', 'data:image/png'];
    expect(isImageAllowed(' HTTPS://cdn.example.com/a.png', prefixes)).toBe(true);
    expect(isImageAllowed('data:image/png;base64,AAAA', prefixes)).toBe(true);
    expect(isImageAllowed('http://cdn.example.com/a.png', prefixes)).toBe(false);
    expect(isImageAllowed('https://evil.dev/a.png', [])).toBe(false);
  });
});

describe('limitBlocks', () => {
  const { blocks } = parseMarkdown('# A\n\nB\n\nC');

  it('keeps every block without a limit or under it', () => {
    expect(limitBlocks(blocks, undefined)).toEqual({ blocks, isTruncated: false });
    expect(limitBlocks(blocks, 3)).toEqual({ blocks, isTruncated: false });
  });

  it('cuts to the limit and reports truncation', () => {
    expect(limitBlocks(blocks, 2)).toEqual({ blocks: blocks.slice(0, 2), isTruncated: true });
    expect(limitBlocks(blocks, -1)).toEqual({ blocks: [], isTruncated: true });
  });
});
