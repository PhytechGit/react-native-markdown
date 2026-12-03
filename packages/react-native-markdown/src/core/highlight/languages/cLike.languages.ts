import {
  C_CONSTANTS,
  C_KEYWORDS,
  C_TYPES,
  CSHARP_KEYWORDS,
  CSHARP_TYPES,
  GO_KEYWORDS,
  GO_TYPES,
  JAVA_KEYWORDS,
  JAVA_TYPES,
  JS_CONSTANTS,
  JS_KEYWORDS,
  KOTLIN_KEYWORDS,
  NIL_CONSTANTS,
  NULL_CONSTANTS,
  RUST_KEYWORDS,
  RUST_TYPES,
  SWIFT_KEYWORDS,
  TS_KEYWORDS,
  TS_TYPES,
} from '@/core/constants/languageKeywords.constants';
import { createCLikeLanguage } from '@/core/highlight/cLike.language';

export const JAVASCRIPT = createCLikeLanguage({
  name: 'javascript',
  aliases: ['js', 'javascript', 'mjs', 'cjs', 'jsx', 'node'],
  keywords: JS_KEYWORDS,
  constants: JS_CONSTANTS,
  hasTemplateStrings: true,
  hasJsx: true,
});

export const TYPESCRIPT = createCLikeLanguage({
  name: 'typescript',
  aliases: ['ts', 'typescript', 'mts', 'cts', 'tsx'],
  keywords: TS_KEYWORDS,
  types: TS_TYPES,
  constants: JS_CONSTANTS,
  hasTemplateStrings: true,
  hasJsx: true,
});

export const JAVA = createCLikeLanguage({
  name: 'java',
  aliases: ['java'],
  keywords: JAVA_KEYWORDS,
  types: JAVA_TYPES,
  constants: NULL_CONSTANTS,
});

export const KOTLIN = createCLikeLanguage({
  name: 'kotlin',
  aliases: ['kotlin', 'kt', 'kts'],
  keywords: KOTLIN_KEYWORDS,
  constants: NULL_CONSTANTS,
});

export const SWIFT = createCLikeLanguage({
  name: 'swift',
  aliases: ['swift'],
  keywords: SWIFT_KEYWORDS,
  constants: NIL_CONSTANTS,
});

export const GO = createCLikeLanguage({
  name: 'go',
  aliases: ['go', 'golang'],
  keywords: GO_KEYWORDS,
  types: GO_TYPES,
  constants: NIL_CONSTANTS,
  hasTemplateStrings: true,
});

export const RUST = createCLikeLanguage({
  name: 'rust',
  aliases: ['rust', 'rs'],
  keywords: RUST_KEYWORDS,
  types: RUST_TYPES,
  constants: NULL_CONSTANTS,
});

export const C = createCLikeLanguage({
  name: 'c',
  aliases: ['c', 'h', 'cpp', 'c++', 'cc', 'cxx', 'hpp', 'objc', 'objectivec'],
  keywords: C_KEYWORDS,
  types: C_TYPES,
  constants: C_CONSTANTS,
});

export const CSHARP = createCLikeLanguage({
  name: 'csharp',
  aliases: ['csharp', 'cs', 'c#', 'dotnet'],
  keywords: CSHARP_KEYWORDS,
  types: CSHARP_TYPES,
  constants: NULL_CONSTANTS,
});
