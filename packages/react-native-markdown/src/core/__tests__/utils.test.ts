import { parseAttributes } from '@/core/utils/attributes.utils';
import { detectDirection } from '@/core/utils/direction.utils';
import { decodeHtmlEntities } from '@/core/utils/entities.utils';
import { isFenceClosed, parseFenceInfo } from '@/core/utils/fence.utils';
import { createSlugger, toSlug } from '@/core/utils/slug.utils';
import { isSafeUrl } from '@/core/utils/url.utils';

describe('detectDirection', () => {
  it('lets the first word decide when the words are evenly mixed', () => {
    expect(detectDirection('שלום world')).toBe('rtl');
    expect(detectDirection('Hello עולם')).toBe('ltr');
    expect(detectDirection('123 - مرحبا')).toBe('rtl');
  });

  it('keeps a Hebrew sentence RTL when it opens with an English name', () => {
    expect(detectDirection('Block 7 — אין חיישן גידול בבלוק הזה')).toBe('rtl');
    expect(detectDirection('Daisy ממליצה להגדיל את ההשקיה')).toBe('rtl');
  });

  it('keeps an English sentence LTR when it quotes a Hebrew word', () => {
    expect(detectDirection('שלום means peace in Hebrew')).toBe('ltr');
  });

  it('counts words rather than letters', () => {
    expect(detectDirection('עקה ב-ET של הגידול')).toBe('rtl');
    expect(detectDirection('אין Recommendation')).toBe('rtl');
  });

  it('counts a word with any RTL letter as RTL', () => {
    expect(detectDirection('ב-Block ו-Field Area North')).toBe('rtl');
  });

  it('returns null without strong characters', () => {
    expect(detectDirection('123 !? ')).toBeNull();
  });
});

describe('decodeHtmlEntities', () => {
  it('decodes named and numeric entities', () => {
    expect(decodeHtmlEntities('A &amp; B &lt;3 &#x41;&#66;')).toBe('A & B <3 AB');
  });

  it('keeps unknown entities as-is', () => {
    expect(decodeHtmlEntities('&unknown; &#0;')).toBe('&unknown; &#0;');
  });
});

describe('fence utils', () => {
  it('detects closed and open fences', () => {
    expect(isFenceClosed('```js\ncode\n```')).toBe(true);
    expect(isFenceClosed('````\ncode\n```')).toBe(false);
    expect(isFenceClosed('```js\ncode')).toBe(false);
    expect(isFenceClosed('~~~\ncode\n~~~\n')).toBe(true);
  });

  it('splits language and meta', () => {
    expect(parseFenceInfo('chart title="Sales"')).toEqual({ lang: 'chart', meta: 'title="Sales"' });
    expect(parseFenceInfo(undefined)).toEqual({ lang: null, meta: null });
  });
});

describe('slug utils', () => {
  it('creates GitHub-like slugs and keeps unicode letters', () => {
    expect(toSlug('Hello, World!')).toBe('hello-world');
    expect(toSlug('כותרת ראשית')).toBe('כותרת-ראשית');
  });

  it('deduplicates repeated slugs', () => {
    const slugger = createSlugger();
    expect([slugger.slug('A'), slugger.slug('A'), slugger.slug('A')]).toEqual(['a', 'a-1', 'a-2']);
  });
});

describe('isSafeUrl', () => {
  it('allows common protocols and relative urls', () => {
    expect(isSafeUrl('https://x.com')).toBe(true);
    expect(isSafeUrl('mailto:a@b.c')).toBe(true);
    expect(isSafeUrl('/docs')).toBe(true);
  });

  it('rejects script protocols, even obfuscated', () => {
    expect(isSafeUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeUrl(' java\nscript:alert(1)')).toBe(false);
  });
});

describe('parseAttributes', () => {
  it('parses quoted, unquoted, braced and boolean values', () => {
    expect(parseAttributes(`type=bar title="Q1 'sales'" data={[1,2,{"a":3}]} stacked`)).toEqual({
      type: 'bar',
      title: "Q1 'sales'",
      data: '[1,2,{"a":3}]',
      stacked: 'true',
    });
  });

  it('parses id and class shorthands', () => {
    expect(parseAttributes('#main .a .b')).toEqual({ id: 'main', class: 'a b' });
  });
});
