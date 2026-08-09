import { useState } from 'react';
import {
  MapPin, ArrowRight, Sparkles, HelpCircle, Hand, Check, X, ChevronDown,
  BookOpen, Gauge, Wrench, SkipForward, ShieldCheck,
} from 'lucide-react';
import type { Issue } from '@/types';
import { Button } from '@/components/ui';
import { SEVERITY_META, CORRECTION_META, STATUS_META, confidenceLabel, classNames } from '@/lib/ui';
import { SeverityIcon } from '@/components/IssueIcons';

interface IssueCardProps {
  issue: Issue;
  active: boolean;
  onSelect: () => void;
  onNavigate: () => void;
  onApply: (action: 'auto' | 'confirm' | 'skip') => void;
}

export function IssueCard({ issue, active, onSelect, onNavigate, onApply }: IssueCardProps) {
  const [showDetails, setShowDetails] = useState(false);
  const sev = SEVERITY_META[issue.severity];
  const corr = CORRECTION_META[issue.correctionKind];
  const status = STATUS_META[issue.status];
  const conf = confidenceLabel(issue.confidence);
  const resolved = issue.status === 'resolved' || issue.status === 'skipped';

  const corrIcon = { auto: Sparkles, confirm: HelpCircle, manual: Hand };
  const CorrIcon = corrIcon[issue.correctionKind];

  return (
    <div
      onClick={onSelect}
      className={classNames(
        'rounded-xl border bg-white transition-all duration-200 cursor-pointer',
        active ? 'border-brand-300 ring-2 ring-brand-500/20 shadow-card' : 'border-ink-200 hover:border-ink-300 hover:shadow-soft',
        resolved && 'opacity-70'
      )}
    >
      {/* Header */}
      <div className="px-4 pt-3.5 pb-3">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-2 min-w-0">
            <SeverityIcon severity={issue.severity} className="h-4 w-4 shrink-0" />
            <span className={classNames('text-[10px] font-bold uppercase tracking-wide', sev.text)}>{sev.label}</span>
            <span className="text-ink-300">·</span>
            <span className="text-xs font-semibold text-ink-600 truncate">{issue.category}</span>
          </div>
          <span className={classNames('shrink-0 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase', status.bg, status.text, status.border)}>
            <span className={classNames('h-1.5 w-1.5 rounded-full', status.dot)} />
            {status.label}
          </span>
        </div>
        <h4 className="text-sm font-bold text-ink-900 leading-snug">{issue.ruleTitle}</h4>
        <div className="flex items-center gap-1.5 mt-1.5 text-xs text-ink-500">
          <MapPin className="h-3 w-3 shrink-0" />
          <span className="truncate">{issue.location.sectionLabel} · tr.{issue.location.page}</span>
        </div>
      </div>

      {/* Current vs required */}
      <div className="px-4 pb-3 space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-danger-50/60 border border-danger-100 p-2.5">
            <div className="text-[10px] font-bold uppercase tracking-wide text-danger-600 mb-1">Hiện tại</div>
            <div className="text-xs text-ink-800 font-medium leading-snug">{issue.current}</div>
          </div>
          <div className="rounded-lg bg-accent-50/60 border border-accent-100 p-2.5">
            <div className="text-[10px] font-bold uppercase tracking-wide text-accent-600 mb-1">Yêu cầu</div>
            <div className="text-xs text-ink-800 font-medium leading-snug">{issue.required}</div>
          </div>
        </div>

        {/* Tags row */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className={classNames('inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[10px] font-bold', corr.bg, corr.text, corr.border)}>
            <CorrIcon className="h-3 w-3" />
            {corr.short}
          </span>
          <span className="inline-flex items-center gap-1 rounded-md border border-ink-200 bg-ink-50 px-1.5 py-0.5 text-[10px] font-semibold text-ink-600">
            <Gauge className="h-3 w-3" />
            {issue.confidence}% · <span className={conf.color}>{conf.label}</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-md border border-ink-200 bg-ink-50 px-1.5 py-0.5 text-[10px] font-semibold text-ink-600">
            <BookOpen className="h-3 w-3" />
            {issue.regulationSource}
          </span>
        </div>
      </div>

      {/* Expand toggle */}
      <button
        onClick={(e) => { e.stopPropagation(); setShowDetails((s) => !s); }}
        className="w-full flex items-center justify-between px-4 py-2 border-t border-ink-100 text-xs font-semibold text-ink-500 hover:bg-ink-50 transition-colors"
      >
        <span className="flex items-center gap-1.5">
          <Wrench className="h-3.5 w-3.5" />
          {showDetails ? 'Ẩn chi tiết' : 'Hiển thị khuyến nghị & chi tiết'}
        </span>
        <ChevronDown className={classNames('h-3.5 w-3.5 transition-transform', showDetails && 'rotate-180')} />
      </button>

      {showDetails && (
        <div className="px-4 py-3.5 border-t border-ink-100 bg-ink-50/40 space-y-3.5 animate-fade-in">
          {/* Recommendation */}
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wide text-ink-400 mb-1">Khuyến nghị sửa chữa</div>
            <p className="text-xs text-ink-700 leading-relaxed">{issue.recommendation}</p>
          </div>

          {/* Preview snippet */}
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wide text-ink-400 mb-1">Văn bản phát hiện</div>
            <p className="text-xs text-ink-600 italic leading-relaxed font-serif bg-white border border-ink-200 rounded-lg p-2.5">
              "{issue.location.preview}"
            </p>
          </div>

          {/* Auto change preview */}
          {issue.autoChange && (
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wide text-ink-400 mb-1.5">Thay đổi đề xuất</div>
              <div className="flex items-center gap-2 text-xs">
                <code className="rounded bg-danger-50 text-danger-700 border border-danger-100 px-2 py-1 font-mono">{issue.autoChange.from}</code>
                <ArrowRight className="h-3.5 w-3.5 text-ink-400 shrink-0" />
                <code className="rounded bg-accent-50 text-accent-700 border border-accent-100 px-2 py-1 font-mono">{issue.autoChange.to}</code>
              </div>
            </div>
          )}

          {/* Manual steps */}
          {issue.manualSteps && issue.manualSteps.length > 0 && (
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wide text-ink-400 mb-1.5">Các bước thủ công yêu cầu</div>
              <ol className="space-y-1.5">
                {issue.manualSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-ink-700 leading-relaxed">
                    <span className="shrink-0 h-4 w-4 rounded-full bg-ink-200 text-ink-600 text-[10px] font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Rule reference */}
          <div className="flex items-center gap-1.5 text-[11px] text-ink-500 bg-white border border-ink-200 rounded-lg px-2.5 py-2">
            <BookOpen className="h-3.5 w-3.5 text-ink-400" />
            <span>Quy tắc <span className="font-mono font-semibold text-ink-700">{issue.ruleId}</span> · {issue.regulationSource}</span>
          </div>
        </div>
      )}

      {/* Actions */}
      {!resolved && (
        <div className="px-4 py-3 border-t border-ink-100 flex items-center gap-2 flex-wrap">
          <Button size="sm" variant="ghost" onClick={(e) => { e.stopPropagation(); onNavigate(); }} leftIcon={<MapPin className="h-3.5 w-3.5" />}>
            Xem trong tài liệu
          </Button>
          <div className="ml-auto flex items-center gap-2">
            {issue.correctionKind === 'manual' ? (
              <span className="text-[11px] font-semibold text-ink-500 flex items-center gap-1">
                <Hand className="h-3.5 w-3.5" /> Sửa thủ công
              </span>
            ) : issue.correctionKind === 'confirm' ? (
              <Button size="sm" variant="secondary" onClick={(e) => { e.stopPropagation(); onApply('confirm'); }} leftIcon={<Check className="h-3.5 w-3.5" />}>
                Áp dụng & xác nhận
              </Button>
            ) : (
              <Button size="sm" variant="subtle" onClick={(e) => { e.stopPropagation(); onApply('auto'); }} leftIcon={<Sparkles className="h-3.5 w-3.5" />}>
                Sửa tự động
              </Button>
            )}
            <Button size="sm" variant="ghost" onClick={(e) => { e.stopPropagation(); onApply('skip'); }} className="text-ink-400 hover:text-ink-600">
              <SkipForward className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      )}
      {resolved && (
        <div className="px-4 py-2.5 border-t border-ink-100 flex items-center gap-2 text-xs font-semibold">
          {issue.status === 'resolved' ? (
            <>
              <ShieldCheck className="h-4 w-4 text-accent-600" />
              <span className="text-accent-700">Đã xử lý — sẽ không xuất hiện khi quét lại</span>
            </>
          ) : (
            <>
              <X className="h-4 w-4 text-ink-400" />
              <span className="text-ink-500">Đã bỏ qua</span>
            </>
          )}
        </div>
      )}
    </div>
  );
}
