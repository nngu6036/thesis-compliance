import type { ReactNode } from 'react';
import { classNames } from '@/lib/ui';

type Tone = 'neutral' | 'brand' | 'accent' | 'warn' | 'danger' | 'ink';

interface BadgeProps {
  children: ReactNode;
  tone?: Tone;
  size?: 'sm' | 'md';
  dot?: boolean;
  className?: string;
}

const tones: Record<Tone, string> = {
  neutral: 'bg-ink-100 text-ink-700 border-ink-200',
  brand: 'bg-brand-50 text-brand-700 border-brand-200',
  accent: 'bg-accent-50 text-accent-700 border-accent-200',
  warn: 'bg-warn-50 text-warn-700 border-warn-200',
  danger: 'bg-danger-50 text-danger-700 border-danger-200',
  ink: 'bg-ink-900 text-white border-ink-900',
};

const dotTones: Record<Tone, string> = {
  neutral: 'bg-ink-400',
  brand: 'bg-brand-500',
  accent: 'bg-accent-500',
  warn: 'bg-warn-500',
  danger: 'bg-danger-500',
  ink: 'bg-white/70',
};

export function Badge({ children, tone = 'neutral', size = 'sm', dot, className }: BadgeProps) {
  return (
    <span
      className={classNames(
        'inline-flex items-center gap-1.5 rounded-full border font-semibold tracking-wide whitespace-nowrap',
        size === 'sm' ? 'px-2 py-0.5 text-[10px] uppercase' : 'px-2.5 py-1 text-xs',
        tones[tone],
        className
      )}
    >
      {dot && <span className={classNames('h-1.5 w-1.5 rounded-full', dotTones[tone])} />}
      {children}
    </span>
  );
}
