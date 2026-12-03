import { findLanguage, highlightCode } from '@/core/highlight/highlightCode';
import type { CodeLine, HighlightKind } from '@/core/typescript/highlight.types';

const kindsOf = (lines: CodeLine[], kind: HighlightKind) =>
  lines
    .flat()
    .filter((token) => token.kind === kind)
    .map((token) => token.content);

describe('highlightCode', () => {
  it('highlights JavaScript and TypeScript', () => {
    const lines = highlightCode(
      'const total: number = sum(a, 2); // done\nconst text = `hi there`;\nPromise.resolve(MAX_SIZE).then(log);',
      'ts',
    );
    expect(kindsOf(lines, 'keyword')).toEqual(['const', 'const']);
    expect(kindsOf(lines, 'type')).toEqual(['number', 'Promise']);
    expect(kindsOf(lines, 'function')).toEqual(['sum', 'resolve', 'then']);
    expect(kindsOf(lines, 'number')).toEqual(['2']);
    expect(kindsOf(lines, 'comment')).toEqual(['// done']);
    expect(kindsOf(lines, 'string')).toEqual(['`hi there`']);
    expect(kindsOf(lines, 'constant')).toEqual(['MAX_SIZE']);
  });

  it('does not treat keywords inside identifiers as keywords', () => {
    expect(kindsOf(highlightCode('const ifdef = format;', 'js'), 'keyword')).toEqual(['const']);
  });

  it('highlights JSX tags and attributes', () => {
    const lines = highlightCode('<View style={styles.root} />', 'tsx');
    expect(kindsOf(lines, 'tag')).toEqual(['View']);
    expect(kindsOf(lines, 'attribute')).toEqual(['style']);
  });

  it('highlights JSON keys apart from values', () => {
    const lines = highlightCode('{ "name": "chart", "size": 3, "ok": true }', 'json');
    expect(kindsOf(lines, 'property')).toEqual(['"name"', '"size"', '"ok"']);
    expect(kindsOf(lines, 'string')).toEqual(['"chart"']);
    expect(kindsOf(lines, 'constant')).toEqual(['true']);
  });

  it('highlights Python definitions', () => {
    const lines = highlightCode('@cache\ndef load(path):\n    return None  # nothing', 'py');
    expect(kindsOf(lines, 'meta')).toEqual(['@cache']);
    expect(kindsOf(lines, 'function')).toEqual(['load']);
    expect(kindsOf(lines, 'constant')).toEqual(['None']);
    expect(kindsOf(lines, 'comment')).toEqual(['# nothing']);
  });

  it('highlights shell variables, commands and flags', () => {
    const lines = highlightCode('npm install --save-dev "$PKG" # deps', 'bash');
    expect(kindsOf(lines, 'function')).toEqual(['npm']);
    expect(kindsOf(lines, 'attribute')).toEqual(['--save-dev']);
    expect(kindsOf(lines, 'string')).toEqual(['"$PKG"']);
    expect(kindsOf(lines, 'comment')).toEqual(['# deps']);
  });

  it('highlights SQL keywords case-insensitively', () => {
    expect(kindsOf(highlightCode('SELECT id FROM plots where id = 1', 'sql'), 'keyword')).toEqual([
      'SELECT',
      'FROM',
      'where',
    ]);
  });

  it('highlights diff lines', () => {
    const lines = highlightCode('@@ -1 +1 @@\n-old\n+new\n same', 'diff');
    expect(kindsOf(lines, 'deleted')).toEqual(['-old']);
    expect(kindsOf(lines, 'inserted')).toEqual(['+new']);
  });

  it('highlights Markdown structure and inline syntax', () => {
    const lines = highlightCode(
      '## Title #1\n\n- [x] **Bold** and *em* with `code`\n> [Docs](https://x.dev) ~~old~~ $x^2$\n```ts\nconst a = 1;\n```\n| a | b |',
      'md',
    );
    expect(kindsOf(lines, 'keyword')).toEqual(['##']);
    expect(kindsOf(lines, 'function')).toEqual([' Title #1']);
    expect(kindsOf(lines, 'operator')).toEqual(['-', '> ']);
    expect(kindsOf(lines, 'constant')).toEqual(['[x]']);
    expect(kindsOf(lines, 'type')).toEqual(['**Bold**']);
    expect(kindsOf(lines, 'attribute')).toEqual(['*em*']);
    expect(kindsOf(lines, 'string')).toEqual(['`code`']);
    expect(kindsOf(lines, 'property')).toEqual(['Docs']);
    expect(kindsOf(lines, 'tag')).toEqual(['https://x.dev']);
    expect(kindsOf(lines, 'deleted')).toEqual(['~~old~~']);
    expect(kindsOf(lines, 'number')).toEqual(['$x^2$']);
    expect(kindsOf(lines, 'meta')).toEqual(['```ts', '```']);
  });

  it('does not treat a mid-line hash as a heading', () => {
    const lines = highlightCode('Issue #42 is fixed', 'markdown');
    expect(kindsOf(lines, 'keyword')).toEqual([]);
  });

  it('splits multi-line tokens into lines', () => {
    const lines = highlightCode('/* a\nb */\nx', 'js');
    expect(lines).toHaveLength(3);
    expect(lines[0]).toEqual([{ kind: 'comment', content: '/* a' }]);
    expect(lines[1]).toEqual([{ kind: 'comment', content: 'b */' }]);
  });

  it('returns plain lines for unknown languages', () => {
    expect(highlightCode('a\nb', 'brainfuck')).toEqual([
      [{ kind: 'plain', content: 'a' }],
      [{ kind: 'plain', content: 'b' }],
    ]);
    expect(highlightCode('', null)).toEqual([[]]);
  });

  it('resolves aliases case-insensitively', () => {
    expect(findLanguage('TSX')?.name).toBe('typescript');
    expect(findLanguage('yml')?.name).toBe('yaml');
    expect(findLanguage(null)).toBeUndefined();
  });
});
