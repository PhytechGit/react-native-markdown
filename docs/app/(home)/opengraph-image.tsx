import { OG_SIZE } from '@/constants/og.constants';
import { SITE_TITLE } from '@/constants/site.constants';
import { renderOgImage } from '@/lib/og';

export const alt = SITE_TITLE;
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OpengraphImage() {
  return renderOgImage({
    eyebrow: 'v0.1.0',
    title: 'Markdown for React Native.',
    description: 'Pure JS. Built to stream AI. Tables, code, math, RTL and your own components.',
  });
}
