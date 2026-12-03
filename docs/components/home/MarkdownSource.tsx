'use client';

import { highlightCode } from '@phytech/react-native-markdown';

import { TOKEN_CLASSES } from '@/constants/home.constants';
import { cn } from '@/lib/cn';

interface MarkdownSourceProps {
  source: string;
  hasCaret?: boolean;
  hasLineNumbers?: boolean;
  className?: string;
}

export function MarkdownSource({
  source,
  hasCaret = false,
  hasLineNumbers = false,
  className,
}: MarkdownSourceProps) {
  const lines = highlightCode(source, 'markdown');
  return (
    <pre
      dir="auto"
      className={cn('font-mono text-[13px] leading-[1.7] whitespace-pre-wrap text-ink', className)}
    >
      {lines.map((tokens, lineIndex) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: lines have no identity beyond their position
        <span key={lineIndex} className="flex">
          {hasLineNumbers ? (
            <span className="w-8 shrink-0 select-none pe-3 text-end text-ink-muted/50">
              {lineIndex + 1}
            </span>
          ) : null}
          <span className="min-w-0 flex-1">
            {tokens.map((token, tokenIndex) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: tokens have no identity beyond their position
              <span key={tokenIndex} className={TOKEN_CLASSES[token.kind]}>
                {token.content}
              </span>
            ))}
            {hasCaret && lineIndex === lines.length - 1 ? (
              <span className="animate-caret ms-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-signal" />
            ) : null}
            {tokens.length === 0 ? ' ' : null}
          </span>
        </span>
      ))}
    </pre>
  );
}
