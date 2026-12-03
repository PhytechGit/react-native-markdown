import { fireEvent, render, renderHook, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { highlightCode, parseMarkdown, type TableNode } from '@/core';
import { GITHUB_LIGHT } from '@/renderer/constants/codeThemes.constants';
import { LIGHT_THEME } from '@/renderer/constants/theme.constants';
import { useDeepStable } from '@/renderer/hooks/useDeepStable';
import { Markdown } from '@/renderer/Markdown';
import type { ComponentRenderProps } from '@/renderer/typescript/components.types';
import { getCodeStyleGroups, toCodeSegments } from '@/renderer/utils/code.utils';
import { defineComponent } from '@/renderer/utils/components.utils';
import { isDeepEqual } from '@/renderer/utils/equality.utils';
import { toAnchor } from '@/renderer/utils/link.utils';
import { estimateColumnWidths } from '@/renderer/utils/table.utils';

const ChartRender = ({ props }: ComponentRenderProps<{ title: string }>) => (
  <Text>chart:{props.title}</Text>
);

describe('isDeepEqual', () => {
  it('compares plain data structurally', () => {
    expect(isDeepEqual({ a: [1, { b: 'x' }] }, { a: [1, { b: 'x' }] })).toBe(true);
    expect(isDeepEqual({ a: [1, { b: 'x' }] }, { a: [1, { b: 'y' }] })).toBe(false);
    expect(isDeepEqual({ a: 1 }, { a: 1, b: undefined })).toBe(false);
    expect(isDeepEqual([1, 2], { 0: 1, 1: 2 })).toBe(false);
    expect(isDeepEqual(Number.NaN, Number.NaN)).toBe(true);
  });

  it('compares functions, class instances and React elements by identity', () => {
    const render = () => null;
    expect(isDeepEqual({ render }, { render })).toBe(true);
    expect(isDeepEqual({ render }, { render: () => null })).toBe(false);
    expect(isDeepEqual(new Date(0), new Date(0))).toBe(false);
    expect(isDeepEqual(<Text>a</Text>, <Text>a</Text>)).toBe(false);
  });
});

describe('useDeepStable', () => {
  it('keeps the previous reference while the value is structurally equal', async () => {
    const { result, rerender } = await renderHook(
      ({ value }: { value: { colors: { link: string } } }) => useDeepStable(value),
      {
        initialProps: { value: { colors: { link: 'red' } } },
      },
    );
    const first = result.current;
    await rerender({ value: { colors: { link: 'red' } } });
    expect(result.current).toBe(first);
    await rerender({ value: { colors: { link: 'blue' } } });
    expect(result.current).not.toBe(first);
  });
});

describe('code segments', () => {
  it('treats tokens styled like plain text as plain and groups identical styles', () => {
    const groups = getCodeStyleGroups(GITHUB_LIGHT);
    expect(groups.punctuation).toBeNull();
    expect(groups.operator).toBe(groups.keyword);
    expect(groups.string).toBe('string');
  });

  it('merges same-styled tokens across whitespace and keeps the text intact', () => {
    const code = 'const a = 1;\nreturn a;';
    const segments = toCodeSegments(highlightCode(code, 'ts'), getCodeStyleGroups(GITHUB_LIGHT));
    expect(segments.map((segment) => segment.content).join('')).toBe(code);
    expect(segments.length).toBeLessThan(highlightCode(code, 'ts').flat().length);
    expect(segments.every((segment, index) => segment.kind !== segments[index + 1]?.kind)).toBe(
      true,
    );
  });
});

describe('link utils', () => {
  it('keeps malformed percent escapes in anchors instead of throwing', () => {
    expect(toAnchor('#caf%C3%A9')).toBe('café');
    expect(toAnchor('#bad%E0%A4%A')).toBe('bad%E0%A4%A');
  });
});

describe('table utils', () => {
  it('estimates widths for very large tables', () => {
    const rows = Array.from({ length: 150_000 }, (_, index) => `| ${index} | x |`).join('\n');
    const [table] = parseMarkdown(`| a | b |\n|---|---|\n${rows}`).blocks as TableNode[];
    expect(estimateColumnWidths(table as TableNode, LIGHT_THEME)).toHaveLength(2);
  });
});

describe('block updates', () => {
  it('re-renders a block whose text is unchanged when parse options change', async () => {
    const { rerender } = await render(<Markdown math={false}>{'Area $x^2$'}</Markdown>);
    expect(screen.getByText('Area $x^2$')).toBeOnTheScreen();
    await rerender(<Markdown math>{'Area $x^2$'}</Markdown>);
    expect(screen.getByText('x²')).toBeOnTheScreen();
  });

  it('updates task indexes of later lists when an earlier task is added', async () => {
    const onTaskToggle = jest.fn();
    const { rerender } = await render(
      <Markdown onTaskToggle={onTaskToggle}>{'- [ ] a\n\ntext\n\n- [ ] b'}</Markdown>,
    );
    await rerender(
      <Markdown onTaskToggle={onTaskToggle}>{'- [ ] a\n- [ ] new\n\ntext\n\n- [ ] b'}</Markdown>,
    );
    const boxes = screen.getAllByRole('checkbox');
    await fireEvent.press(boxes[boxes.length - 1] as NonNullable<(typeof boxes)[number]>);
    expect(onTaskToggle).toHaveBeenCalledWith(2, true);
  });

  it('resolves references once streaming ends', async () => {
    const source = 'See [docs].\n\nmore\n\n[docs]: https://x.com';
    const { rerender } = await render(<Markdown streaming>{'See [docs].\n\nmore'}</Markdown>);
    await rerender(<Markdown streaming>{source}</Markdown>);
    expect(screen.queryByRole('link', { name: 'docs' })).toBeNull();
    await rerender(<Markdown>{source}</Markdown>);
    expect(screen.getByRole('link', { name: 'docs' })).toBeOnTheScreen();
  });

  it('does not re-parse custom components when given an equal inline components object', async () => {
    const parse = jest.fn(() => ({ title: 'x' }));
    const chart = defineComponent({ parse, render: ChartRender });
    const source = '```chart\n{}\n```';
    const { rerender } = await render(<Markdown components={{ chart }}>{source}</Markdown>);
    const calls = parse.mock.calls.length;
    await rerender(<Markdown components={{ chart }}>{source}</Markdown>);
    expect(parse.mock.calls.length).toBe(calls);
    expect(screen.getByText('chart:x')).toBeOnTheScreen();
  });
});
