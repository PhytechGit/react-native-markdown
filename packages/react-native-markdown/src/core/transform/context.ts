import type { ParseOptions } from '@/core/typescript/parser.types';
import type { TransformContext } from '@/core/typescript/tokens.types';
import { createSlugger } from '@/core/utils/slug.utils';

export interface TransformSeed {
  headingTexts: readonly string[];
  taskCount: number;
}

export const EMPTY_SEED: TransformSeed = { headingTexts: [], taskCount: 0 };

export const createTransformContext = (
  options: ParseOptions,
  seed: TransformSeed = EMPTY_SEED,
): TransformContext => {
  const slugger = createSlugger();
  for (const text of seed.headingTexts) {
    slugger.slug(text);
  }
  let taskIndex = seed.taskCount;
  return {
    slug: slugger.slug,
    softBreak: options.breaks ? '\n' : ' ',
    nextTaskIndex: () => taskIndex++,
  };
};
