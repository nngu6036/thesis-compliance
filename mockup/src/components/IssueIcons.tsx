import type { Severity, CorrectionKind } from '@/types';
import { AlertOctagon, AlertTriangle, Info, Lightbulb, Sparkles, HelpCircle, Hand } from 'lucide-react';

export function SeverityIcon({ severity, className }: { severity: Severity; className?: string }) {
  const map = {
    critical: { Icon: AlertOctagon, color: 'text-danger-500' },
    major: { Icon: AlertTriangle, color: 'text-warn-500' },
    minor: { Icon: Info, color: 'text-brand-500' },
    suggestion: { Icon: Lightbulb, color: 'text-accent-500' },
  };
  const { Icon, color } = map[severity];
  return <Icon className={`${color} ${className ?? ''}`} />;
}

export function CorrectionIcon({ kind, className }: { kind: CorrectionKind; className?: string }) {
  const map = {
    auto: Sparkles,
    confirm: HelpCircle,
    manual: Hand,
  };
  const Icon = map[kind];
  return <Icon className={className} />;
}
