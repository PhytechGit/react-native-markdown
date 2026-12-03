import {
  C,
  CSHARP,
  GO,
  JAVA,
  JAVASCRIPT,
  KOTLIN,
  RUST,
  SWIFT,
  TYPESCRIPT,
} from '@/core/highlight/languages/cLike.languages';
import {
  CSS,
  DIFF,
  JSON_LANGUAGE,
  MARKDOWN,
  MARKUP,
  YAML,
} from '@/core/highlight/languages/data.languages';
import { BASH, PYTHON, SQL } from '@/core/highlight/languages/script.languages';
import type { LanguageDefinition } from '@/core/typescript/highlight.types';

export const LANGUAGES: readonly LanguageDefinition[] = [
  JAVASCRIPT,
  TYPESCRIPT,
  JAVA,
  KOTLIN,
  SWIFT,
  GO,
  RUST,
  C,
  CSHARP,
  PYTHON,
  BASH,
  SQL,
  JSON_LANGUAGE,
  YAML,
  MARKUP,
  CSS,
  DIFF,
  MARKDOWN,
];
