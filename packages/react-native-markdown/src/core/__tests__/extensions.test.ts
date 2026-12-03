import { parseMarkdown } from '@/core/parse';
import type { BlockNode } from '@/core/typescript/ast.types';

describe('footnotes', () => {
  it('parses references and definitions and orders footnotes by first reference', () => {
    const document = parseMarkdown(
      'B[^b] then A[^a].\n\n[^a]: Alpha note.\n[^b]: Beta **note**.\n[^c]: Unused.',
    );
    expect(document.blocks[0]).toMatchObject({
      type: 'paragraph',
      children: [
        { type: 'text', value: 'B' },
        { type: 'footnoteReference', id: 'b' },
        { type: 'text', value: ' then A' },
        { type: 'footnoteReference', id: 'a' },
        { type: 'text', value: '.' },
      ],
    });
    expect(document.footnotes.map((footnote) => footnote.id)).toEqual(['b', 'a', 'c']);
    expect(document.footnotes[0]?.children[0]).toMatchObject({ type: 'paragraph' });
  });

  it('supports indented multi-line definitions', () => {
    const [, definition] = parseMarkdown('x[^1]\n\n[^1]: First line\n    second line').blocks;
    expect(definition).toMatchObject({
      type: 'footnoteDefinition',
      children: [
        { type: 'paragraph', children: [{ type: 'text', value: 'First line second line' }] },
      ],
    });
  });
});

describe('alerts', () => {
  it.each(['NOTE', 'TIP', 'IMPORTANT', 'WARNING', 'CAUTION'])('parses %s alerts', (kind) => {
    const [alert] = parseMarkdown(`> [!${kind}]\n> Be careful.`).blocks;
    expect(alert).toMatchObject({
      type: 'alert',
      kind: kind.toLowerCase(),
      children: [{ type: 'paragraph', children: [{ type: 'text', value: 'Be careful.' }] }],
    });
  });

  it('keeps regular blockquotes', () => {
    expect(parseMarkdown('> [!UNKNOWN] text').blocks[0]?.type).toBe('blockquote');
  });
});

describe('math', () => {
  it('parses inline math with dollar and paren delimiters', () => {
    expect(parseMarkdown('Area $\\pi r^2$ and \\(x_1\\)').blocks[0]).toMatchObject({
      children: [
        { type: 'text', value: 'Area ' },
        { type: 'inlineMath', value: '\\pi r^2' },
        { type: 'text', value: ' and ' },
        { type: 'inlineMath', value: 'x_1' },
      ],
    });
  });

  it('does not treat currency as math', () => {
    expect(parseMarkdown('It costs $5 to $10.').blocks[0]).toMatchObject({
      children: [{ type: 'text', value: 'It costs $5 to $10.' }],
    });
  });

  it('parses display math blocks', () => {
    expect(parseMarkdown('$$\n\\sum_i x_i\n$$\n\ntext').blocks[0]).toMatchObject({
      type: 'math',
      value: '\\sum_i x_i',
      isClosed: true,
      direction: 'ltr',
    });
    expect(parseMarkdown('\\[ a^2 + b^2 \\]').blocks[0]).toMatchObject({
      type: 'math',
      value: 'a^2 + b^2',
    });
    expect(parseMarkdown('$$\nx + ').blocks[0]).toMatchObject({ type: 'math', isClosed: false });
  });

  it('can be disabled', () => {
    expect(parseMarkdown('$x$', { math: false }).blocks[0]).toMatchObject({
      children: [{ type: 'text', value: '$x$' }],
    });
  });
});

describe('block extension boundaries', () => {
  it.each(['a::b', 'see <Chart />', 'x[^1]: y', 'price$$5$$'])(
    'does not split a paragraph on mid-line markers: %s',
    (source) => {
      expect(parseMarkdown(source, { componentNames: ['Chart'] }).blocks).toHaveLength(1);
    },
  );
});

describe('nested components', () => {
  const outline = (blocks: BlockNode[]): unknown[] =>
    blocks.map((block) =>
      block.type === 'component'
        ? { name: block.name, isClosed: block.isClosed, children: outline(block.children) }
        : block.type,
    );

  it('closes nested container directives at the matching fence', () => {
    const { blocks } = parseMarkdown(':::tabs\n:::note\ninner\n:::\nafter\n:::\n\nout');
    expect(outline(blocks)).toEqual([
      {
        name: 'tabs',
        isClosed: true,
        children: [{ name: 'note', isClosed: true, children: ['paragraph'] }, 'paragraph'],
      },
      'paragraph',
    ]);
  });

  it('closes nested component tags of the same name at the matching tag', () => {
    const source = '<Card>\n<Card>\ninner\n</Card>\n<Card x />\nafter\n</Card>\n\nout';
    const { blocks } = parseMarkdown(source, { componentNames: ['Card'] });
    expect(outline(blocks)).toEqual([
      {
        name: 'Card',
        isClosed: true,
        children: [
          { name: 'Card', isClosed: true, children: ['paragraph'] },
          { name: 'Card', isClosed: true, children: [] },
          'paragraph',
        ],
      },
      'paragraph',
    ]);
  });

  it('keeps an outer directive open while only the inner one is closed', () => {
    const [block] = parseMarkdown(':::tabs\n:::note\ninner\n:::\nmore').blocks;
    expect(block).toMatchObject({ type: 'component', name: 'tabs', isClosed: false });
  });
});
