import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { classNames } from '@/lib/ui';

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

interface SelectProps {
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  icon?: ReactNode;
  disabled?: boolean;
  className?: string;
}

export function Select({ value, options, onChange, placeholder = 'Select…', label, icon, disabled, className }: SelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  return (
    <div className={classNames('relative', className)} ref={ref}>
      {label && <label className="block text-xs font-semibold text-ink-600 mb-1.5 uppercase tracking-wide">{label}</label>}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
        className={classNames(
          'w-full h-11 px-3.5 flex items-center justify-between gap-2 rounded-xl border bg-white text-left transition-all focus-ring',
          open ? 'border-brand-400 ring-2 ring-brand-500/20' : 'border-ink-200 hover:border-ink-300',
          disabled && 'opacity-50 pointer-events-none',
          !selected && 'text-ink-400'
        )}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          {icon && <span className="shrink-0 text-ink-400">{icon}</span>}
          <span className="truncate text-sm font-medium text-ink-800">{selected ? selected.label : placeholder}</span>
        </span>
        <ChevronDown className={classNames('shrink-0 h-4 w-4 text-ink-400 transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="absolute z-30 mt-1.5 w-full bg-white rounded-xl border border-ink-200 shadow-lift py-1.5 max-h-64 overflow-y-auto animate-scale-in origin-top ghost-scrollbar">
          {options.map((o) => {
            const active = o.value === value;
            return (
              <button
                key={o.value}
                type="button"
                disabled={o.disabled}
                onClick={() => {
                  onChange(o.value);
                  setOpen(false);
                }}
                className={classNames(
                  'w-full text-left px-3 py-2 flex items-start gap-2.5 transition-colors',
                  active ? 'bg-brand-50' : 'hover:bg-ink-50',
                  o.disabled && 'opacity-40 pointer-events-none'
                )}
              >
                <span className="flex-1 min-w-0">
                  <span className={classNames('block text-sm font-medium truncate', active ? 'text-brand-700' : 'text-ink-800')}>{o.label}</span>
                  {o.description && <span className="block text-xs text-ink-500 mt-0.5 truncate">{o.description}</span>}
                </span>
                {active && <Check className="shrink-0 h-4 w-4 text-brand-600 mt-0.5" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
