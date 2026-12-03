import Link from 'next/link';
import type { ReactNode } from 'react';

import { tokenizeInline } from '@/utils/inlineText.utils';

export function InlineText({ text }: { text: string }) {
  return tokenizeInline(text).map((token, index) => {
    const key = `${token.kind}-${index}`;
    if (token.kind === 'code') {
      return <code key={key}>{token.text}</code>;
    }
    if (token.kind === 'link') {
      return (
        <Link key={key} href={token.href}>
          {token.text}
        </Link>
      );
    }
    return token.text;
  });
}

export const renderInline = (value: ReactNode) =>
  typeof value === 'string' ? <InlineText text={value} /> : value;
