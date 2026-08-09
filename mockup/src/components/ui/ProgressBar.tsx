import { classNames } from '@/lib/ui';

interface ProgressBarProps {
  value: number;
  max?: number;
  tone?: 'brand' | 'accent' | 'warn' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

const tones = {
  brand: 'bg-brand-500',
  accent: 'bg-accent-500',
  warn: 'bg-warn-500',
  danger: 'bg-danger-500',
};

const heights = { sm: 'h-1.5', md: 'h-2', lg: 'h-3' };

export function ProgressBar({ value, max = 100, tone = 'brand', size = 'md', showLabel, className }: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={classNames('w-full', className)}>
      <div className={classNames('w-full bg-ink-100 rounded-full overflow-hidden', heights[size])}>
        <div
          className={classNames('h-full rounded-full transition-all duration-700 ease-out', tones[tone])}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && <div className="mt-1 text-[11px] text-ink-500 font-medium">{Math.round(pct)}%</div>}
    </div>
  );
}
