import { ArrowUpRight, Bot } from 'lucide-react';
import Link from 'next/link';

import { AGENT_FILES, AGENT_TERMINAL_LINES } from '@/constants/home.constants';

export function AgentsSection() {
  return (
    <section className="bg-inverse text-on-inverse">
      <div className="mx-auto grid w-full max-w-[1400px] gap-12 px-4 py-24 md:px-6 lg:grid-cols-12 [&>*]:min-w-0">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-signal">
            <Bot className="size-4" aria-hidden />
            For AI agents
          </span>
          <h2 className="text-3xl leading-[1.08] font-semibold tracking-[-0.035em] text-balance md:text-5xl">
            Docs your coding agent can read.
          </h2>
          <p className="text-lg text-on-inverse/70">
            Point Claude, Cursor or Copilot at these files, and they write correct code with the
            library on the first try.
          </p>
        </div>
        <div className="flex flex-col gap-6 lg:col-span-7">
          <ul className="border-t border-on-inverse/25 font-mono text-sm">
            {AGENT_FILES.map((file) => (
              <li key={file.path} className="border-b border-on-inverse/25">
                <Link
                  href={file.href}
                  className="group grid min-h-12 grid-cols-[1fr_auto] items-center gap-4 py-3 transition-colors hover:text-signal"
                >
                  <span>{file.path}</span>
                  <span className="label flex items-center gap-2 text-on-inverse/50 group-hover:text-signal">
                    {file.description}
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="border border-on-inverse/25 p-5 font-mono text-[12.5px] leading-relaxed">
            <p className="mb-3 text-on-inverse/50">
              <span className="text-signal">$</span> curl -s /llms.txt
            </p>
            {AGENT_TERMINAL_LINES.map(({ id, text }) => (
              <p key={id} className={text.startsWith('#') ? 'text-signal' : 'text-on-inverse/85'}>
                {text || ' '}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
