import { createDocumentParser, parseMarkdown } from '@/core/parse';
import type { BlockNode, ListNode } from '@/core/typescript/ast.types';

const first = (source: string, componentNames?: string[]): BlockNode => {
  const [block] = parseMarkdown(source, { componentNames }).blocks;
  if (!block) {
    throw new Error('no block parsed');
  }
  return block;
};

describe('parseMarkdown', () => {
  it('parses headings with slug and direction', () => {
    expect(first('## שלום *עולם*')).toMatchObject({
      type: 'heading',
      depth: 2,
      slug: 'שלום-עולם',
      direction: 'rtl',
      children: [
        { type: 'text', value: 'שלום ' },
        { type: 'emphasis', children: [{ type: 'text', value: 'עולם' }] },
      ],
    });
  });

  it('parses inline formatting, links and decoded text', () => {
    const block = first('A &amp; **b** ~~c~~ `d<e` [l](https://x.com "t") ![i](https://i.png)');
    expect(block).toMatchObject({
      type: 'paragraph',
      children: [
        { type: 'text', value: 'A & ' },
        { type: 'strong' },
        { type: 'text', value: ' ' },
        { type: 'delete' },
        { type: 'text', value: ' ' },
        { type: 'inlineCode', value: 'd<e' },
        { type: 'text', value: ' ' },
        { type: 'link', url: 'https://x.com', title: 't' },
        { type: 'text', value: ' ' },
        { type: 'image', url: 'https://i.png', alt: 'i' },
      ],
    });
  });

  it('drops unsafe link urls', () => {
    expect(first('[x](javascript:alert(1))')).toMatchObject({
      children: [{ type: 'link', url: '' }],
    });
  });

  it('turns soft breaks into spaces unless breaks is on', () => {
    expect(first('a\nb')).toMatchObject({ children: [{ type: 'text', value: 'a b' }] });
    expect(parseMarkdown('a\nb', { breaks: true }).blocks[0]).toMatchObject({
      children: [{ type: 'text', value: 'a' }, { type: 'break' }, { type: 'text', value: 'b' }],
    });
  });

  it('parses nested and task lists with document-order task indexes', () => {
    const list = first('- [ ] one\n  - [x] nested\n- two\n\n3. x') as ListNode;
    expect(list).toMatchObject({ type: 'list', ordered: false, start: 1, depth: 0 });
    expect(list.items[0]).toMatchObject({ checked: false, taskIndex: 0 });
    expect(list.items[0]?.children[1]).toMatchObject({
      type: 'list',
      depth: 1,
      items: [{ checked: true, taskIndex: 1 }],
    });
    expect(list.items[1]).toMatchObject({ checked: null, taskIndex: null });
    expect(parseMarkdown('- a\n\n3. x').blocks[1]).toMatchObject({ ordered: true, start: 3 });
  });

  it('parses tables with alignment and plain text', () => {
    expect(first('| שם | b |\n|:-:|--:|\n| `x` | **y** |')).toMatchObject({
      type: 'table',
      align: ['center', 'right'],
      direction: 'rtl',
      header: [{ plainText: 'שם' }, { plainText: 'b' }],
      rows: [[{ plainText: 'x' }, { plainText: 'y' }]],
    });
  });

  it('parses code blocks with language, meta and closed state', () => {
    expect(first('```ts title=a\nconst a = 1;\n```')).toMatchObject({
      type: 'code',
      lang: 'ts',
      meta: 'title=a',
      value: 'const a = 1;',
      isClosed: true,
      direction: 'ltr',
    });
    expect(first('```chart\n{"a":')).toMatchObject({ type: 'code', isClosed: false });
  });

  it('parses blockquotes and thematic breaks', () => {
    const { blocks } = parseMarkdown('> quote\n\n---');
    expect(blocks.map((block) => block.type)).toEqual(['blockquote', 'thematicBreak']);
  });

  it('assigns stable keys to blocks', () => {
    const { blocks } = parseMarkdown('# a\n\npara\n\n- x');
    expect(blocks.map((block) => block.key)).toEqual(['0', '1', '2']);
  });

  it('detects the document direction from the first strong block', () => {
    expect(parseMarkdown('123\n\nשלום').direction).toBe('rtl');
  });
});

describe('component syntax', () => {
  it('parses container directives with markdown children', () => {
    expect(first(':::callout{type=warning #a}\n**Careful** here\n:::\n\nafter')).toMatchObject({
      type: 'component',
      source: 'directive',
      name: 'callout',
      attributes: { type: 'warning', id: 'a' },
      isClosed: true,
      children: [{ type: 'paragraph' }],
    });
  });

  it('marks unterminated container directives as open', () => {
    expect(first(':::callout\nstreaming')).toMatchObject({ type: 'component', isClosed: false });
  });

  it('parses leaf directives', () => {
    expect(first('::chart{type=bar data="[1,2]"}')).toMatchObject({
      type: 'component',
      name: 'chart',
      attributes: { type: 'bar', data: '[1,2]' },
      isClosed: true,
    });
  });

  it('parses registered component tags only', () => {
    expect(first('<Chart type="line" data={[1, 2]} />', ['Chart'])).toMatchObject({
      type: 'component',
      source: 'tag',
      name: 'Chart',
      attributes: { type: 'line', data: '[1, 2]' },
      isClosed: true,
    });
    const unregistered = parseMarkdown('<Chart type="line" />').blocks;
    expect(unregistered.some((block) => block.type === 'component')).toBe(false);
  });

  it('parses paired tags with markdown children', () => {
    expect(first('<Card title="x">\n- a\n</Card>', ['Card'])).toMatchObject({
      type: 'component',
      children: [{ type: 'list' }],
      isClosed: true,
    });
    expect(first('<Card title="x">\npartial', ['Card'])).toMatchObject({ isClosed: false });
  });
});

describe('createDocumentParser', () => {
  it('reuses unchanged leading blocks between parses', () => {
    const parser = createDocumentParser();
    const first = parser.parse('# A\n\npara one\n\npara');
    const second = parser.parse('# A\n\npara one\n\npara two');
    expect(second.blocks[0]).toBe(first.blocks[0]);
    expect(second.blocks[1]).toBe(first.blocks[1]);
    expect(second.blocks[2]).not.toBe(first.blocks[2]);
    expect(second).toEqual(parseMarkdown('# A\n\npara one\n\npara two'));
  });

  it('re-creates blocks when link definitions change', () => {
    const parser = createDocumentParser();
    const first = parser.parse('See [x].\n\nend');
    const second = parser.parse('See [x].\n\nend\n\n[x]: https://x.com');
    expect(second.blocks[0]).not.toBe(first.blocks[0]);
    expect(second.blocks[0]).toMatchObject({ children: [{}, { type: 'link' }, {}] });
  });
});

describe('backticks in link labels', () => {
  const url = 'https://a.co/plots/1';
  const link = (value: string) => ({
    type: 'link',
    url,
    title: null,
    children: [{ type: 'text', value }],
  });
  const getInline = (markdown: string) => {
    const block = parseMarkdown(markdown).blocks[0];
    return block?.type === 'paragraph' ? block.children : [];
  };

  it('keeps a link whose label has a lone backtick', () => {
    expect(getInline(`[ג\`ם 641](${url})`)).toEqual([link('ג`ם 641')]);
  });

  it('keeps several such links apart', () => {
    expect(getInline(`[ג\`ם 641](${url}), [ג\`ם 642](${url}) end`)).toEqual([
      link('ג`ם 641'),
      { type: 'text', value: ', ' },
      link('ג`ם 642'),
      { type: 'text', value: ' end' },
    ]);
  });

  it('keeps them inside bold text', () => {
    expect(getInline(`**[ג\`ם 641](${url}), [ג\`ם 642](${url})**`)).toEqual([
      {
        type: 'strong',
        children: [link('ג`ם 641'), { type: 'text', value: ', ' }, link('ג`ם 642')],
      },
    ]);
  });

  it('keeps bold around one of several such links', () => {
    expect(getInline(`**[ג\`ם 641](${url})**, [ג\`ם 642](${url})`)).toEqual([
      { type: 'strong', children: [link('ג`ם 641')] },
      { type: 'text', value: ', ' },
      link('ג`ם 642'),
    ]);
  });

  it('leaves fenced code and code spans that hold a bracket untouched', () => {
    const code = '[a`b](c)';
    expect(parseMarkdown(`\`\`\`\n${code}\n\`\`\``).blocks[0]).toMatchObject({ value: code });
    expect(getInline('`a[` then `b](c)')[0]).toEqual({ type: 'inlineCode', value: 'a[' });
  });

  it('keeps the raw source of the block', () => {
    const markdown = `[ג\`ם 641](${url})`;
    expect(parseMarkdown(markdown).blocks[0]?.raw).toBe(markdown);
  });

  it('keeps them inside table cells', () => {
    const table = parseMarkdown(`| מקטע |\n|---|\n| [ג\`ם 641](${url}) |`).blocks[0];
    expect(table?.type === 'table' && table.rows[0]?.[0]?.children).toEqual([link('ג`ם 641')]);
  });

  it('still renders inline code in a label, and links inside inline code as code', () => {
    expect(getInline(`[a \`b\` c](${url})`)).toMatchObject([
      {
        type: 'link',
        children: [{ value: 'a ' }, { type: 'inlineCode', value: 'b' }, { value: ' c' }],
      },
    ]);
    expect(getInline('`[a](b)`')).toEqual([{ type: 'inlineCode', value: '[a](b)' }]);
  });
});

describe('backticks between Hebrew letters', () => {
  it('keeps bold names and never pairs their backticks into code', () => {
    expect(parseMarkdown('**ג`ם 641** ו-**ג`ם 642**').blocks[0]).toMatchObject({
      children: [
        { type: 'strong', children: [{ value: 'ג`ם 641' }] },
        { value: ' ו-' },
        { type: 'strong', children: [{ value: 'ג`ם 642' }] },
      ],
    });
  });

  it('still renders Hebrew inline code', () => {
    expect(parseMarkdown('הקלידו `שלום` כאן').blocks[0]).toMatchObject({
      children: [{ value: 'הקלידו ' }, { type: 'inlineCode', value: 'שלום' }, { value: ' כאן' }],
    });
  });
});

describe('tildes', () => {
  it('keeps number ranges written with a single tilde', () => {
    const text = 'valve 622: 7.973~11.653 mm, valve 611: 1.2~3.4 mm';
    expect(parseMarkdown(text).blocks[0]).toMatchObject({
      children: [{ type: 'text', value: text }],
    });
  });

  it('strikes through text between double tildes', () => {
    expect(parseMarkdown('~5 ~~old~~ new').blocks[0]).toMatchObject({
      children: [
        { value: '~5 ' },
        { type: 'delete', children: [{ value: 'old' }] },
        { value: ' new' },
      ],
    });
  });
});

describe('block direction', () => {
  it('takes container direction from the first child with text, skipping code', () => {
    const document = parseMarkdown('> ```\n> code\n> ```\n> שלום\n\n- 123\n- עברית');
    expect(document.blocks.map((block) => block.direction)).toEqual(['rtl', 'rtl']);
  });

  it('detects table direction from header or body cells', () => {
    expect(parseMarkdown('| 1 | 2 |\n|---|---|\n| שלום | x |').blocks[0]?.direction).toBe('rtl');
  });

  it('keeps a Hebrew table RTL when its first header is English', () => {
    const table = '| Plot | המלצה | כמות |\n|---|---|---|\n| A1 | להגדיל השקיה | 6 מ״מ |';
    expect(parseMarkdown(table).blocks[0]?.direction).toBe('rtl');
  });

  it('records the direction of each table cell, null when it has no letters', () => {
    const table = parseMarkdown('| בלוק | שבועי |\n|---|---|\n| A8 | 52.4 / 39.7 |').blocks[0];
    expect(table?.type === 'table' && table.header.map((cell) => cell.direction)).toEqual([
      'rtl',
      'rtl',
    ]);
    expect(table?.type === 'table' && table.rows[0]?.map((cell) => cell.direction)).toEqual([
      'ltr',
      null,
    ]);
  });

  it('keeps every Hebrew list item RTL however many English links it lists', () => {
    const links = (count: number) =>
      Array.from({ length: count }, (_, index) => `[Blk ${index}B](https://a.co/${index})`).join(
        ', ',
      );
    const markdown = [
      `- **דולגו כי הם פרויקטים של השקיה בלבד:** ${links(10)} ועוד.`,
      `- **דולגו בגלל חוסר בנתוני חיישן השקיה:** ${links(4)}.`,
      `- **עדיין לא נותחו:** **${links(9)}** ועוד.`,
    ].join('\n');
    const list = parseMarkdown(markdown).blocks[0];
    const items = list?.type === 'list' ? list.items : [];
    expect(list?.direction).toBe('rtl');
    expect(items.map((item) => item.direction)).toEqual(['rtl', 'rtl', 'rtl']);
    expect(items.map((item) => item.children[0]?.direction)).toEqual(['rtl', 'rtl', 'rtl']);
  });

  it('keeps an English line LTR when it lists Hebrew links', () => {
    const markdown = 'Skipped: [חלקה צפונית](https://a.co/1), [חלקה דרומית](https://a.co/2)';
    expect(parseMarkdown(markdown).blocks[0]?.direction).toBe('ltr');
  });

  it('takes the direction from the links when a block has no other words', () => {
    expect(parseMarkdown('- [חלקה 7](https://a.co)').blocks[0]?.direction).toBe('rtl');
    expect(parseMarkdown('- [Block 7](https://a.co)').blocks[0]?.direction).toBe('ltr');
  });

  it('takes table direction from the header when the body is mostly Latin', () => {
    const table = '| חלקה | כמות |\n|---|---|\n| D26 North | 44.3 mm |\n| E42 South | 57 mm |';
    expect(parseMarkdown(table).blocks[0]?.direction).toBe('rtl');
  });

  it('keeps Hebrew list items RTL when they open with an English plot link', () => {
    const list = parseMarkdown(
      '- [**Block 7**](https://x.com/7) — 3 ימי עקה בשבוע האחרון.\n- [**P3**](https://x.com/3) — להגדיל השקיה',
    ).blocks[0];
    expect(list?.direction).toBe('rtl');
    expect(list?.type === 'list' && list.items.map((item) => item.direction)).toEqual([
      'rtl',
      'rtl',
    ]);
  });

  it('keeps a Hebrew reason RTL when it lists English plot names', () => {
    const item =
      '- **עקת צמח ועקה מעל ה-ET של הגידול**: D26, E42, F50, G62, H70, I90, J102 ו-M130.';
    expect(parseMarkdown(item).blocks[0]?.direction).toBe('rtl');
  });
});

describe('paragraph interruption by extensions', () => {
  it('still splits a paragraph at a directive, math block or footnote line', () => {
    const types = parseMarkdown('text\n:::note\nin\n:::\nmore\n$$\nx\n$$\nend\n[^1]: n').blocks.map(
      (block) => block.type,
    );
    expect(types).toEqual([
      'paragraph',
      'component',
      'paragraph',
      'math',
      'paragraph',
      'footnoteDefinition',
    ]);
  });
});
