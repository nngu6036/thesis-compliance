import { Search, SlidersHorizontal, X } from 'lucide-react';
import { classNames } from '@/lib/ui';
import type { IssueFilter } from '@/state/ReviewContext';

interface FilterBarProps {
  filter: IssueFilter;
  onChange: (f: IssueFilter) => void;
  totalCount: number;
  shownCount: number;
}

const SEVERITIES = ['critical', 'major', 'minor', 'suggestion'] as const;
const SEV_LABEL: Record<string, string> = {
  critical: 'Nghiêm trọng',
  major: 'Lớn',
  minor: 'Nhỏ',
  suggestion: 'Gợi ý',
};
const SEV_STYLE: Record<string, string> = {
  critical: 'data-[on=true]:bg-danger-50 data-[on=true]:text-danger-700 data-[on=true]:border-danger-200',
  major: 'data-[on=true]:bg-warn-50 data-[on=true]:text-warn-700 data-[on=true]:border-warn-200',
  minor: 'data-[on=true]:bg-brand-50 data-[on=true]:text-brand-700 data-[on=true]:border-brand-200',
  suggestion: 'data-[on=true]:bg-accent-50 data-[on=true]:text-accent-700 data-[on=true]:border-accent-200',
};

const KINDS = ['auto', 'confirm', 'manual'] as const;
const KIND_LABEL: Record<string, string> = { auto: 'Sửa tự động', confirm: 'Xác nhận', manual: 'Thủ công' };
const KIND_STYLE: Record<string, string> = {
  auto: 'data-[on=true]:bg-accent-50 data-[on=true]:text-accent-700 data-[on=true]:border-accent-200',
  confirm: 'data-[on=true]:bg-warn-50 data-[on=true]:text-warn-700 data-[on=true]:border-warn-200',
  manual: 'data-[on=true]:bg-ink-100 data-[on=true]:text-ink-700 data-[on=true]:border-ink-300',
};

function toggle(arr: string[], val: string): string[] {
  return arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];
}

export function FilterBar({ filter, onChange, totalCount, shownCount }: FilterBarProps) {
  const hasFilters = filter.severities.length || filter.categories.length || filter.correctionKinds.length || filter.search;

  return (
    <div className="space-y-3">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
        <input
          value={filter.search}
          onChange={(e) => onChange({ ...filter, search: e.target.value })}
          placeholder="Tìm vấn đề theo quy tắc, mục, hoặc văn bản…"
          className="w-full h-10 pl-9 pr-3 rounded-xl border border-ink-200 bg-white text-sm placeholder:text-ink-400 focus-ring focus:border-brand-400"
        />
      </div>

      {/* Severity filters */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[10px] font-bold uppercase tracking-wide text-ink-400 mr-1">Mức độ</span>
        {SEVERITIES.map((s) => {
          const on = filter.severities.includes(s);
          return (
            <button
              key={s}
              data-on={on}
              onClick={() => onChange({ ...filter, severities: toggle(filter.severities, s) })}
              className={classNames(
                'rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all',
                SEV_STYLE[s],
                on ? 'border-current shadow-soft' : 'border-ink-200 text-ink-500 hover:border-ink-300'
              )}
            >
              {SEV_LABEL[s]}
            </button>
          );
        })}
      </div>

      {/* Correction kind filters */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[10px] font-bold uppercase tracking-wide text-ink-400 mr-1">Loại sửa</span>
        {KINDS.map((k) => {
          const on = filter.correctionKinds.includes(k);
          return (
            <button
              key={k}
              data-on={on}
              onClick={() => onChange({ ...filter, correctionKinds: toggle(filter.correctionKinds, k) })}
              className={classNames(
                'rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all',
                KIND_STYLE[k],
                on ? 'border-current shadow-soft' : 'border-ink-200 text-ink-500 hover:border-ink-300'
              )}
            >
              {KIND_LABEL[k]}
            </button>
          );
        })}
      </div>

      {/* Result count + clear */}
      <div className="flex items-center justify-between pt-1">
        <span className="text-xs font-semibold text-ink-500 flex items-center gap-1.5">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          {shownCount} / {totalCount} vấn đề
        </span>
        {hasFilters && (
          <button
            onClick={() => onChange({ severities: [], categories: [], correctionKinds: [], statuses: [], search: '' })}
            className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1"
          >
            <X className="h-3 w-3" /> Xóa bộ lọc
          </button>
        )}
      </div>
    </div>
  );
}
