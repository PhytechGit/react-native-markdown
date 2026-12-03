import { LogoMark } from '@/components/LogoMark';

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="size-7" />
      <span className="text-[17px] font-bold tracking-[-0.02em]">Markdown</span>
      <span className="rounded-[3px] font-mono font-semibold border border-rule-strong px-1.5 py-0.5 text-[10px] text-ink-muted">
        RN
      </span>
    </span>
  );
}
