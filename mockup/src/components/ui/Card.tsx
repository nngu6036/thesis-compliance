import type { HTMLAttributes, ReactNode } from 'react';
import { classNames } from '@/lib/ui';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
}

const pads = { none: '', sm: 'p-3', md: 'p-5', lg: 'p-6' };

export function Card({ children, padding = 'md', hover, className, ...rest }: CardProps) {
  return (
    <div
      className={classNames(
        'bg-white rounded-2xl border border-ink-200/80 shadow-card',
        hover && 'transition-all duration-300 hover:shadow-lift hover:border-ink-300',
        pads[padding],
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, icon, action }: { title: string; subtitle?: string; icon?: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3 mb-4">
      <div className="flex items-start gap-3">
        {icon && <div className="shrink-0 h-9 w-9 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">{icon}</div>}
        <div>
          <h3 className="text-sm font-bold text-ink-900 leading-tight">{title}</h3>
          {subtitle && <p className="text-xs text-ink-500 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}
