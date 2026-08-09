import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { classNames } from '@/lib/ui';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  icon?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizes = { sm: 'max-w-md', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl' };

export function Modal({ open, onClose, title, subtitle, icon, children, footer, size = 'md' }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-ink-950/40 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div
        className={classNames(
          'relative w-full bg-white rounded-2xl shadow-lift border border-ink-200 animate-scale-in flex flex-col max-h-[90vh]',
          sizes[size]
        )}
        role="dialog"
        aria-modal="true"
      >
        {(title || icon) && (
          <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-4 border-b border-ink-100">
            <div className="flex items-start gap-3">
              {icon && <div className="shrink-0 h-10 w-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">{icon}</div>}
              <div>
                {title && <h2 className="text-base font-bold text-ink-900 leading-tight">{title}</h2>}
                {subtitle && <p className="text-sm text-ink-500 mt-1">{subtitle}</p>}
              </div>
            </div>
            <button
              onClick={onClose}
              className="shrink-0 h-8 w-8 rounded-lg text-ink-400 hover:text-ink-700 hover:bg-ink-100 transition-colors flex items-center justify-center focus-ring"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
        <div className="flex-1 overflow-y-auto px-6 py-5 ghost-scrollbar">{children}</div>
        {footer && <div className="px-6 py-4 border-t border-ink-100 bg-ink-50/60 rounded-b-2xl">{footer}</div>}
      </div>
    </div>,
    document.body
  );
}
