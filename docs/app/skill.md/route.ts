import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { MARKDOWN_CONTENT_TYPE, SKILL_FILE_SEGMENTS } from '@/constants/skill.constants';

export const dynamic = 'force-static';
export const revalidate = false;

export async function GET() {
  const skill = await readFile(
    join(/* turbopackIgnore: true */ process.cwd(), ...SKILL_FILE_SEGMENTS),
    'utf8',
  );
  return new Response(skill, { headers: { 'Content-Type': MARKDOWN_CONTENT_TYPE } });
}
