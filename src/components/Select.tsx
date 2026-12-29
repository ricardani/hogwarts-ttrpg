import React from 'react';
import * as RadixSelect from '@radix-ui/react-select';
import { Check, ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectGroup {
  label: string;
  options: SelectOption[];
}

interface SelectProps {
  value: string;
  onValueChange: (value: string) => void;
  options?: SelectOption[];
  groups?: SelectGroup[];
  placeholder?: string;
  'aria-label'?: string;
  id?: string;
  className?: string;
}

// Radix Select does not allow empty-string item values, so '' is mapped to a sentinel.
const EMPTY_SENTINEL = '__empty__';
const toRadix = (v: string) => (v === '' ? EMPTY_SENTINEL : v);
const fromRadix = (v: string) => (v === EMPTY_SENTINEL ? '' : v);

export const Select: React.FC<SelectProps> = ({
  value,
  onValueChange,
  options = [],
  groups = [],
  placeholder = '—',
  className = '',
  id,
  'aria-label': ariaLabel,
}) => {
  const allOptions = [...options, ...groups.flatMap((g) => g.options)];
  const selectedLabel = allOptions.find((o) => o.value === value && o.value !== '')?.label;

  return (
    <RadixSelect.Root value={toRadix(value)} onValueChange={(v) => onValueChange(fromRadix(v))}>
      <RadixSelect.Trigger
        id={id}
        aria-label={ariaLabel}
        className={`wiz-select flex items-center justify-between gap-2 text-left cursor-pointer ${className}`}
      >
        <span className="truncate">{selectedLabel ?? placeholder}</span>
        <RadixSelect.Icon asChild>
          <ChevronDown size={18} aria-hidden="true" className="shrink-0" />
        </RadixSelect.Icon>
      </RadixSelect.Trigger>

      <RadixSelect.Portal>
        <RadixSelect.Content
          position="popper"
          sideOffset={4}
          collisionPadding={8}
          className="wiz-select-content z-50 overflow-hidden rounded-xl border shadow-lg"
        >
          <RadixSelect.Viewport className="wiz-select-viewport p-1.5">
            {options.map((o) => (
              <OptionItem key={o.value} option={o} />
            ))}
            {groups.map((g) => (
              <RadixSelect.Group key={g.label}>
                <RadixSelect.Label className="wiz-select-group-label">{g.label}</RadixSelect.Label>
                {g.options.map((o) => (
                  <OptionItem key={o.value} option={o} />
                ))}
              </RadixSelect.Group>
            ))}
          </RadixSelect.Viewport>
        </RadixSelect.Content>
      </RadixSelect.Portal>
    </RadixSelect.Root>
  );
};

const OptionItem: React.FC<{ option: SelectOption }> = ({ option }) => (
  <RadixSelect.Item value={toRadix(option.value)} className="wiz-select-item">
    <RadixSelect.ItemIndicator className="wiz-select-check">
      <Check size={16} aria-hidden="true" />
    </RadixSelect.ItemIndicator>
    <RadixSelect.ItemText>{option.label}</RadixSelect.ItemText>
  </RadixSelect.Item>
);
