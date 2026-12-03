'use client';

import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from 'fumadocs-ui/components/ui/popover';
import { Check, ChevronDown } from 'lucide-react';

import { cn } from '@/lib/cn';

interface ExampleOption<Value extends string> {
  value: Value;
  label: string;
}

interface ExampleSelectProps<Value extends string> {
  label: string;
  options: readonly ExampleOption<Value>[];
  value: Value;
  onChange: (value: Value) => void;
}

export function ExampleSelect<Value extends string>({
  label,
  options,
  value,
  onChange,
}: ExampleSelectProps<Value>) {
  const selected = options.find((option) => option.value === value);
  return (
    <div className="flex items-center gap-2 text-xs text-fd-muted-foreground">
      <span>{label}</span>
      <Popover>
        <PopoverTrigger
          aria-label={`${label}: ${selected?.label ?? ''}`}
          className={cn(
            buttonVariants({ variant: 'secondary', size: 'sm' }),
            'min-w-32 justify-between gap-2 data-[popup-open]:bg-fd-accent data-[popup-open]:text-fd-accent-foreground',
          )}
        >
          {selected?.label}
          <ChevronDown className="size-3.5 text-fd-muted-foreground" />
        </PopoverTrigger>
        <PopoverContent align="start" className="flex w-auto min-w-48 flex-col">
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <PopoverClose
                key={option.value}
                aria-current={isSelected}
                onClick={() => onChange(option.value)}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-2 rounded-lg p-2 text-start text-sm transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground',
                  isSelected && 'font-medium text-fd-primary',
                )}
              >
                {option.label}
                {isSelected ? <Check className="ms-auto size-3.5" /> : null}
              </PopoverClose>
            );
          })}
        </PopoverContent>
      </Popover>
    </div>
  );
}
