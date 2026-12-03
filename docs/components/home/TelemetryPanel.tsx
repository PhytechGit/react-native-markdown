'use client';

import { TELEMETRY_LABELS } from '@/constants/home.constants';
import { TELEMETRY_DECIMALS } from '@/constants/telemetry.constants';
import { useStreamTelemetry } from '@/hooks/useStreamTelemetry';
import { formatMs } from '@/utils/telemetry.utils';

interface MetricProps {
  label: string;
  value: string;
  unit?: string;
  isHighlighted?: boolean;
}

function Metric({ label, value, unit, isHighlighted }: MetricProps) {
  return (
    <div className="flex flex-col gap-1 border-b border-rule py-4 last:border-b-0">
      <span className="label text-ink-muted">{label}</span>
      <span
        className={
          isHighlighted
            ? 'tabular text-4xl font-bold tracking-[-0.03em] text-signal-text'
            : 'tabular text-2xl font-semibold tracking-[-0.02em]'
        }
      >
        {value}
        {unit ? <span className="ms-1 text-sm font-medium text-ink-muted">{unit}</span> : null}
      </span>
    </div>
  );
}

export function TelemetryPanel({ text }: { text: string }) {
  const telemetry = useStreamTelemetry(text);
  return (
    <div className="flex flex-col px-5">
      <Metric
        label={TELEMETRY_LABELS.incremental}
        value={formatMs(telemetry.incrementalMs, TELEMETRY_DECIMALS)}
        unit="ms"
        isHighlighted
      />
      <Metric
        label={TELEMETRY_LABELS.full}
        value={formatMs(telemetry.fullMs, TELEMETRY_DECIMALS)}
        unit="ms"
      />
      <Metric
        label={TELEMETRY_LABELS.reused}
        value={`${telemetry.reusedBlocks} / ${telemetry.blocks}`}
      />
      <Metric label={TELEMETRY_LABELS.characters} value={String(telemetry.characters)} />
      <Metric label={TELEMETRY_LABELS.chunks} value={String(telemetry.chunks)} />
      <p className="py-4 text-xs leading-relaxed text-ink-muted">{TELEMETRY_LABELS.note}</p>
    </div>
  );
}
