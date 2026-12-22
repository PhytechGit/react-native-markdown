import { fireEvent, render, screen } from '@testing-library/react-native';
import { Linking, StyleSheet, Text } from 'react-native';

import { parseMarkdown } from '@/core';
import { Markdown } from '@/renderer/Markdown';
import { withStreamingCaret } from '@/renderer/utils/caret.utils';
import { mergeLabels, resolveCaret } from '@/renderer/utils/config.utils';
import { formatFootnoteReference } from '@/renderer/utils/footnotes.utils';

describe('alerts', () => {
  it('renders the alert label and content', async () => {
    await render(
      <Markdown labels={{ alerts: { warning: 'Careful' } }}>
        {'> [!WARNING]\n> Hot surface'}
      </Markdown>,
    );
    expect(screen.getByText('Careful')).toBeOnTheScreen();
    expect(screen.getByText('Hot surface')).toBeOnTheScreen();
  });
});

describe('footnotes', () => {
  it('renders superscript references and a numbered footnote list', async () => {
    await render(<Markdown>{'Claim[^src].\n\n[^src]: The source.'}</Markdown>);
    expect(screen.getByText('¹')).toBeOnTheScreen();
    expect(screen.getByText('1.')).toBeOnTheScreen();
    expect(screen.getByText('The source.')).toBeOnTheScreen();
  });

  it('reports footnote jumps through onAnchorPress', async () => {
    const onAnchorPress = jest.fn();
    await render(<Markdown onAnchorPress={onAnchorPress}>{'A[^n]\n\n[^n]: note'}</Markdown>);
    await fireEvent.press(screen.getByText('¹'));
    expect(onAnchorPress).toHaveBeenCalledWith('footnote-n');
  });
});

describe('math', () => {
  it('renders inline and block math as unicode', async () => {
    await render(<Markdown>{'Energy $E = mc^2$\n\n$$\n\\sum_{i=1}^{n} x_i\n$$'}</Markdown>);
    expect(screen.getByText('E = mc²')).toBeOnTheScreen();
    expect(screen.getByText('∑ᵢ₌₁ⁿ xᵢ')).toBeOnTheScreen();
  });

  it('keeps dollar signs as text when math is disabled', async () => {
    await render(<Markdown math={false}>{'Costs $5 and $10'}</Markdown>);
    expect(screen.getByText('Costs $5 and $10')).toBeOnTheScreen();
  });
});

describe('anchors', () => {
  beforeEach(() => jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined));
  afterEach(() => jest.restoreAllMocks());

  it('handles in-document links without opening a URL', async () => {
    const onAnchorPress = jest.fn();
    await render(
      <Markdown onAnchorPress={onAnchorPress}>{'[Jump](#setup-guide)\n\n## Setup guide'}</Markdown>,
    );
    await fireEvent.press(screen.getByRole('link', { name: 'Jump' }));
    expect(onAnchorPress).toHaveBeenCalledWith('setup-guide');
    expect(Linking.openURL).not.toHaveBeenCalled();
  });
});

describe('streaming caret', () => {
  it('shows a caret at the end of the last text only while streaming', async () => {
    const { rerender } = await render(
      <Markdown streaming streamingCaret>
        {'Thinking'}
      </Markdown>,
    );
    expect(screen.getByText('Thinking▍')).toBeOnTheScreen();
    await rerender(<Markdown streamingCaret>{'Thinking'}</Markdown>);
    expect(screen.getByText('Thinking')).toBeOnTheScreen();
  });

  it('appends the caret inside nested lists and code', () => {
    const [list] = withStreamingCaret(parseMarkdown('- a\n- b').blocks, '|');
    expect(list).toMatchObject({
      items: [{}, { children: [{ children: [{ value: 'b' }, { value: '|' }] }] }],
    });
    const [code] = withStreamingCaret(parseMarkdown('```js\nx').blocks, '|');
    expect(code).toMatchObject({ value: 'x|' });
  });

  it('leaves blocks without text untouched', () => {
    const blocks = parseMarkdown('---').blocks;
    expect(withStreamingCaret(blocks, '|')).toBe(blocks);
  });
});

describe('config helpers', () => {
  it('resolves the caret only while streaming', () => {
    expect(resolveCaret(true, true)).toBe('▍');
    expect(resolveCaret(true, '_')).toBe('_');
    expect(resolveCaret(false, true)).toBeNull();
    expect(resolveCaret(true, undefined)).toBeNull();
  });

  it('merges partial alert labels with defaults', () => {
    expect(mergeLabels({ copy: 'Copiar', alerts: { tip: 'Consejo' } })).toMatchObject({
      copy: 'Copiar',
      copied: 'Copied',
      alerts: { tip: 'Consejo', note: 'Note' },
    });
  });

  it('formats footnote references', () => {
    expect(formatFootnoteReference(12, 'x')).toBe('¹²');
    expect(formatFootnoteReference(undefined, 'x')).toBe('[^x]');
  });
});

describe('text props', () => {
  it('forwards font scaling limits to text', async () => {
    await render(<Markdown maxFontSizeMultiplier={1.4}>{'Scaled'}</Markdown>);
    expect(screen.getByText('Scaled').props.maxFontSizeMultiplier).toBe(1.4);
  });
});

describe('preview mode', () => {
  it('renders the first blocks and the truncated footer, without footnotes', async () => {
    await render(
      <Markdown maxBlocks={1} truncatedFooter={<Text>Read more</Text>}>
        {'First[^a]\n\nSecond\n\n[^a]: Note'}
      </Markdown>,
    );
    expect(screen.getByText('Read more')).toBeOnTheScreen();
    expect(screen.queryByText('Second')).toBeNull();
    expect(screen.queryByText('Note')).toBeNull();
  });

  it('hides the footer when nothing was cut', async () => {
    await render(
      <Markdown maxBlocks={5} truncatedFooter={<Text>Read more</Text>}>
        {'Only one'}
      </Markdown>,
    );
    expect(screen.queryByText('Read more')).toBeNull();
  });
});

describe('image allowlist', () => {
  it('shows the alt text instead of loading a blocked image', async () => {
    await render(
      <Markdown allowedImagePrefixes={['https://cdn.example.com/']}>
        {'![Field map](http://tracker.dev/pixel.png)'}
      </Markdown>,
    );
    expect(screen.getByText('Field map')).toBeOnTheScreen();
  });
});

describe('tables', () => {
  const RTL_TABLE = '| בלוק | שבועי |\n|---|---|\n| A8 | 52.4 / 39.7 |\n| B20 | להגדיל |';

  const getCellStyles = (text: string) => {
    const cellText = screen.getByText(text);
    return {
      cell: StyleSheet.flatten(cellText.parent?.props.style),
      text: StyleSheet.flatten(cellText.props.style),
    };
  };

  it('starts every cell of an RTL table on the right', async () => {
    await render(<Markdown>{RTL_TABLE}</Markdown>);
    for (const text of ['בלוק', 'A8', '52.4 / 39.7', 'להגדיל']) {
      expect(getCellStyles(text).cell).toMatchObject({
        direction: 'rtl',
        alignItems: 'flex-start',
      });
    }
  });

  it('lays out each cell text in its own direction, numbers left to right', async () => {
    await render(<Markdown>{RTL_TABLE}</Markdown>);
    expect(getCellStyles('להגדיל').text).toMatchObject({ writingDirection: 'rtl' });
    expect(getCellStyles('A8').text).toMatchObject({ writingDirection: 'ltr' });
    expect(getCellStyles('52.4 / 39.7').text).toMatchObject({ writingDirection: 'ltr' });
  });

  it('lets a column alignment override the start position', async () => {
    await render(<Markdown>{'| a |\n|:-:|\n| b |'}</Markdown>);
    expect(getCellStyles('b').cell.alignItems).toBeUndefined();
    expect(getCellStyles('b').text).toMatchObject({ textAlign: 'center' });
  });
});
