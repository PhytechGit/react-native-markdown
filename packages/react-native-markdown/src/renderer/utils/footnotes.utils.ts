import { type FootnoteDefinitionNode, toSuperscript } from '@/core';

export const getFootnoteNumbers = (footnotes: readonly FootnoteDefinitionNode[]) =>
  new Map(footnotes.map((footnote, index) => [footnote.id, index + 1]));

export const formatFootnoteReference = (number: number | undefined, id: string) =>
  number === undefined ? `[^${id}]` : (toSuperscript(String(number)) ?? `[${number}]`);
