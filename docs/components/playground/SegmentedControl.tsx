'use client';

import { cn } from '@/lib/cn';
import type { SelectOption } from '~/typescript/demo.types';

interface SegmentedControlProps<Value extends string> {
  label: string;
  options: readonly SelectOption<Value>[];
  value: Value;
  onChange: (value: Value) => void;
}

export function SegmentedControl<Value extends string>({
  label,
  options,
  value,
  onChange,
}: SegmentedControlProps<Value>) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-fd-muted-foreground">{label}</span>
      <div
        className="flex rounded-lg border bg-fd-secondary p-0.5"
        role="radiogroup"
        aria-label={label}
      >
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
            className={cn(
              'rounded-md px-2.5 py-1 text-xs transition-colors',
              option.value === value
                ? 'bg-fd-background font-medium text-fd-foreground shadow-sm'
                : 'text-fd-muted-foreground hover:text-fd-foreground',
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
