import { LANGUAGES } from '@/core/highlight/languages';
import { splitLines, tokenize } from '@/core/highlight/tokenize';
import type { CodeLine, LanguageDefinition } from '@/core/typescript/highlight.types';

const LANGUAGES_BY_ALIAS = new Map<string, LanguageDefinition>(
  LANGUAGES.flatMap((language) => language.aliases.map((alias) => [alias, language] as const)),
);

export const findLanguage = (name: string | null): LanguageDefinition | undefined =>
  name ? LANGUAGES_BY_ALIAS.get(name.toLowerCase()) : undefined;

export const getSupportedLanguages = (): string[] => [...LANGUAGES_BY_ALIAS.keys()];

export const highlightCode = (code: string, language: string | null): CodeLine[] => {
  const definition = findLanguage(language);
  return splitLines(definition ? tokenize(code, definition) : [{ kind: 'plain', content: code }]);
};
