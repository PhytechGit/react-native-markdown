import { isInsideOpenFence, repairMarkdown } from '@/core/streaming/repair';

describe('repairMarkdown', () => {
  it.each([
    ['**bold', '**bold**'],
    ['some *italic', 'some *italic*'],
    ['~~gone', '~~gone~~'],
    ['**bold *both', '**bold *both***'],
    ['call `fn(', 'call `fn(`'],
    ['**bold `code', '**bold `code`**'],
    ['**bold ', '**bold** '],
  ])('closes unterminated inline markers: %s', (input, expected) => {
    expect(repairMarkdown(input)).toBe(expected);
  });

  it.each([
    ['done **', 'done '],
    ['wait *', 'wait '],
  ])('drops a dangling marker at the end: %s', (input, expected) => {
    expect(repairMarkdown(input)).toBe(expected);
  });

  it.each([
    '**bold** and *it*',
    '* list item',
    '2 * 3 = 6',
    '`a * b`',
    'snake_case_name',
    '\\*escaped',
  ])('leaves complete or non-emphasis text alone: %s', (input) => {
    expect(repairMarkdown(input)).toBe(input);
  });

  it('only repairs the last block', () => {
    expect(repairMarkdown('**a\n\nnext **b')).toBe('**a\n\nnext **b**');
  });

  it('turns incomplete links into text and drops incomplete images', () => {
    expect(repairMarkdown('see [docs](https://exa')).toBe('see docs');
    expect(repairMarkdown('see [doc')).toBe('see doc');
    expect(repairMarkdown('pic ![alt](https://img')).toBe('pic ');
    expect(repairMarkdown('see [docs](https://x.com) done')).toBe('see [docs](https://x.com) done');
  });

  it('hides a table until its separator row is complete', () => {
    expect(repairMarkdown('Intro\n| a | b |')).toBe('Intro');
    expect(repairMarkdown('| a | b |\n| --- |')).toBe('');
    expect(repairMarkdown('| a | b |\n| --- | --- |')).toBe('| a | b |\n| --- | --- |');
    expect(repairMarkdown('| a | b |\n|---|---|\n| 1 | **2')).toBe(
      '| a | b |\n|---|---|\n| 1 | **2**',
    );
  });

  it('does not touch content inside an open code fence', () => {
    const source = '```js\nconst a = `x **';
    expect(isInsideOpenFence(source)).toBe(true);
    expect(repairMarkdown(source)).toBe(source);
    expect(isInsideOpenFence('```js\na\n```\n')).toBe(false);
  });

  it('hides a fence until its info line is complete', () => {
    expect(repairMarkdown('Intro\n\n```char')).toBe('Intro\n\n');
    expect(repairMarkdown('Intro\n\n```chart\n')).toBe('Intro\n\n```chart\n');
    expect(repairMarkdown('```chart\n{ "a": 1 }')).toBe('```chart\n{ "a": 1 }');
  });

  it('normalizes Windows line endings', () => {
    expect(repairMarkdown('a\r\n\r\n**b')).toBe('a\n\n**b**');
  });

  it.each([
    '[a](https://x.com/*path) more',
    'see https://x.com/a*b more',
    '<https://x.com/a_b> more',
    'math $a*b$ more',
    '<Card label="*" />',
    '**a**\n***\nb',
    ':::note{title="*"}\nbody',
    'snake_case and file_name.py',
  ])('does not treat markers inside urls, math, tags or rules as open: %s', (input) => {
    expect(repairMarkdown(input)).toBe(input);
  });

  it('keeps emphasis that ends right after a url', () => {
    expect(repairMarkdown('*see https://x.com*')).toBe('*see https://x.com*');
  });

  it('closes underscore emphasis only at word boundaries', () => {
    expect(repairMarkdown('__bold')).toBe('__bold__');
    expect(repairMarkdown('an _idea')).toBe('an _idea_');
    expect(repairMarkdown('my_var')).toBe('my_var');
  });

  it('does not open inline code at a backtick inside a word or a link label', () => {
    const link = '[ג`ם 641](https://a.co)';
    expect(repairMarkdown(`${link} ו`)).toBe(`${link} ו`);
    expect(repairMarkdown(`${link}, [ג\`ם 6`)).toBe(`${link}, ג\`ם 6`);
    expect(repairMarkdown('run `npm i')).toBe('run `npm i`');
  });

  it('hides a partial footnote reference', () => {
    expect(repairMarkdown('Text[^1')).toBe('Text');
    expect(repairMarkdown('Text[^')).toBe('Text');
  });

  it('hides a partial closing fence', () => {
    expect(repairMarkdown('```py\nprint(1)\n``')).toBe('```py\nprint(1)\n');
    expect(repairMarkdown('~~~\nraw\n~')).toBe('~~~\nraw\n');
  });

  it('does not touch a closed fence that contains blank lines', () => {
    const source = '```js\nconst a = 1;\n\nconst b = a ** 2;\n```';
    expect(repairMarkdown(source)).toBe(source);
    expect(repairMarkdown(`${source}\n**after`)).toBe(`${source}\n**after**`);
  });

  it('hides a bare number that may become the next ordered list item', () => {
    expect(repairMarkdown('1. one\n\n2')).toBe('1. one\n\n');
    expect(repairMarkdown('1. one\n\n2.')).toBe('1. one\n\n2.');
  });

  it.each([
    ['many link openers', '[]('.repeat(100_000)],
    ['many brackets', '['.repeat(300_000)],
    ['a long table separator', `| a |\n|-${' '.repeat(300_000)}x`],
    ['long trailing whitespace', `**a${' '.repeat(300_000)}x`],
  ])('stays linear on %s', (_name, block) => {
    const start = performance.now();
    repairMarkdown(block);
    expect(performance.now() - start).toBeLessThan(500);
  });

  it('trims incomplete links on a line with several brackets', () => {
    expect(repairMarkdown('[a] and [b](https://x')).toBe('[a] and b');
    expect(repairMarkdown('see [x [y](https://z')).toBe('see x y');
    expect(repairMarkdown('note [^1')).toBe('note ');
  });

  it('stays fast on a long last block', () => {
    const block = 'word *em* $5 <b and https://x.com/a_b '.repeat(5000);
    const start = performance.now();
    repairMarkdown(block);
    expect(performance.now() - start).toBeLessThan(500);
  });
});
