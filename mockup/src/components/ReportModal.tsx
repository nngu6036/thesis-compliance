import { useMemo, useState } from 'react';
import {
  Gauge, TrendingUp, TrendingDown, Download, FileText, ShieldCheck, ArrowRight,
  CheckCircle2, XCircle, AlertTriangle, Sparkles, Hand, HelpCircle, FileCheck2, Award,
} from 'lucide-react';
import { useReview } from '@/state/ReviewContext';
import { Button, Card, ScoreGauge, Badge, Modal } from '@/components/ui';
import { classNames, scoreColor, formatTimestamp } from '@/lib/ui';
import type { Issue } from '@/types';

interface ReportModalProps {
  open: boolean;
  onClose: () => void;
}

export function ReportModal({ open, onClose }: ReportModalProps) {
  const { config, baseline, current, previous, appliedCount, isRescanning, rescan } = useReview();
  const [downloaded, setDownloaded] = useState<'docx' | 'report' | null>(null);

  const before = previous ?? baseline;
  const beforeScore = before?.score ?? 0;
  const afterScore = current?.score ?? 0;
  const delta = afterScore - beforeScore;

  const resolvedIssues = useMemo(() => current?.issues.filter((i) => i.status === 'resolved') ?? [], [current]);
  const skippedIssues = useMemo(() => current?.issues.filter((i) => i.status === 'skipped') ?? [], [current]);
  const remainingIssues = useMemo(() => current?.issues.filter((i) => i.status === 'open') ?? [], [current]);

  const categoryBreakdown = useMemo(() => {
    if (!current || !before) return [];
    const map = new Map<string, { before: number; after: number; resolved: number }>();
    for (const i of before.issues) {
      const e = map.get(i.category) ?? { before: 0, after: 0, resolved: 0 };
      e.before += 1;
      map.set(i.category, e);
    }
    for (const i of current.issues) {
      const e = map.get(i.category) ?? { before: 0, after: 0, resolved: 0 };
      if (i.status === 'open') e.after += 1;
      if (i.status === 'resolved') e.resolved += 1;
      map.set(i.category, e);
    }
    return Array.from(map.entries()).sort((a, b) => b[1].before - a[1].before);
  }, [before, current]);

  if (!current || !baseline) return null;

  const afterMeta = scoreColor(afterScore);
  const verdict =
    afterScore >= 85 ? { label: 'Đạt chuẩn — sẵn sàng nộp', icon: Award, color: 'text-accent-600', bg: 'bg-accent-50', border: 'border-accent-200' } :
    afterScore >= 65 ? { label: 'Cần chỉnh sửa — xử lý các vấn đề còn lại', icon: AlertTriangle, color: 'text-warn-600', bg: 'bg-warn-50', border: 'border-warn-200' } :
    { label: 'Không đạt — cần làm lại đáng kể', icon: XCircle, color: 'text-danger-600', bg: 'bg-danger-50', border: 'border-danger-200' };

  function simulateDownload(kind: 'docx' | 'report') {
    setDownloaded(kind);
    window.setTimeout(() => setDownloaded(null), 2400);
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Báo cáo tuân thủ"
      subtitle={config ? `${config.fileName} · ${config.programmeLabel} · ${config.year} · Đã quét ${formatTimestamp(current.timestamp)}` : ''}
      icon={<Gauge className="h-5 w-5" />}
      size="xl"
      footer={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button variant="secondary" size="sm" loading={isRescanning} onClick={rescan} leftIcon={<TrendingUp className="h-3.5 w-3.5" />}>
            Quét lại
          </Button>
          <Button size="sm" onClick={onClose} rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
            Về đầu trang
          </Button>
        </div>
      }
    >
      {/* Score comparison */}
      <div className="rounded-2xl border border-ink-200 p-5 mb-5">
        <div className="grid md:grid-cols-[auto_1fr_auto] gap-5 md:gap-6 items-center">
          <div className="flex flex-col items-center mx-auto">
            <ScoreGauge score={afterScore} size={130} />
            <Badge tone={afterScore >= 85 ? 'accent' : afterScore >= 65 ? 'warn' : 'danger'} className="mt-2">
              {afterMeta.label}
            </Badge>
          </div>

          <div className="min-w-0">
            <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold ${verdict.bg} ${verdict.color} ${verdict.border}`}>
              <verdict.icon className="h-4 w-4" />
              {verdict.label}
            </div>
            <h3 className="mt-3 text-lg font-extrabold text-ink-900">
              {appliedCount > 0 ? `Cải thiện ${delta} điểm` : 'Quét ban đầu hoàn tất'}
            </h3>
            <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">
              {appliedCount > 0
                ? `Bạn đã áp dụng ${appliedCount} sửa chữa. Còn ${remainingIssues.length} vấn đề cần chú ý trước khi nộp bản cuối.`
                : `Phát hiện ${remainingIssues.length} vấn đề cần chú ý trước khi nộp bản cuối.`}
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2.5 max-w-sm">
              <Stat label="Trước" value={beforeScore} sub="điểm" tone={scoreColor(beforeScore).text} />
              <Stat label="Sau" value={afterScore} sub="điểm" tone={afterMeta.text} />
              <div className="rounded-xl border border-ink-200 bg-white p-2.5 text-center">
                <div className="text-[10px] font-bold uppercase tracking-wide text-ink-400">Thay đổi</div>
                <div className={`text-xl font-extrabold leading-none mt-1 flex items-center justify-center gap-1 ${delta > 0 ? 'text-accent-600' : delta < 0 ? 'text-danger-600' : 'text-ink-500'}`}>
                  {delta > 0 ? <TrendingUp className="h-3.5 w-3.5" /> : delta < 0 ? <TrendingDown className="h-3.5 w-3.5" /> : null}
                  {delta > 0 ? '+' : ''}{delta}
                </div>
                <div className="text-[10px] text-ink-400 font-medium mt-0.5">điểm</div>
              </div>
            </div>
          </div>

          {/* Downloads */}
          <div className="md:border-l md:border-ink-100 md:pl-6 w-full md:w-52">
            <div className="text-xs font-bold uppercase tracking-wide text-ink-400 mb-2.5">Xuất tệp</div>
            <div className="space-y-2">
              <DownloadButton
                icon={FileText}
                title="Tài liệu đã sửa"
                subtitle="Vogel_L_KhoaLuan_da_sua.docx"
                onClick={() => simulateDownload('docx')}
                done={downloaded === 'docx'}
              />
              <DownloadButton
                icon={FileCheck2}
                title="Báo cáo tuân thủ"
                subtitle="Vogel_L_bao_cao_tuan_thu.pdf"
                onClick={() => simulateDownload('report')}
                done={downloaded === 'report'}
              />
            </div>
            <p className="text-[11px] text-ink-400 mt-2.5 leading-relaxed">
              Xuất mô phỏng — tệp tạo theo yêu cầu.
            </p>
          </div>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        <SummaryCard icon={CheckCircle2} value={resolvedIssues.length} label="Đã xử lý" tone="accent" />
        <SummaryCard icon={AlertTriangle} value={remainingIssues.length} label="Còn lại" tone="warn" />
        <SummaryCard icon={Hand} value={remainingIssues.filter((i) => i.correctionKind === 'manual').length} label="Cần thủ công" tone="neutral" />
        <SummaryCard icon={XCircle} value={skippedIssues.length} label="Đã bỏ qua" tone="ink" />
      </div>

      {/* Category breakdown + Change log */}
      <div className="grid lg:grid-cols-2 gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Gauge className="h-4 w-4 text-ink-400" />
            <h4 className="text-sm font-bold text-ink-900">Phân tích theo mục</h4>
          </div>
          <div className="space-y-3">
            {categoryBreakdown.map(([cat, vals]) => {
              const reduction = vals.before - vals.after;
              return (
                <div key={cat}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-ink-700">{cat}</span>
                    <span className="text-xs font-semibold text-ink-500">
                      {vals.after}/{vals.before} còn lại
                      {reduction > 0 && <span className="text-accent-600 ml-1.5">−{reduction} đã sửa</span>}
                    </span>
                  </div>
                  <div className="flex gap-1">
                    <div className="flex-1 h-2 bg-ink-100 rounded-full overflow-hidden">
                      <div className="h-full bg-warn-400 rounded-full transition-all duration-700" style={{ width: `${(vals.after / vals.before) * 100}%` }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="h-4 w-4 text-ink-400" />
            <h4 className="text-sm font-bold text-ink-900">Sửa chữa đã áp dụng</h4>
            <span className="ml-auto text-xs font-semibold text-ink-500">{resolvedIssues.length} thay đổi</span>
          </div>
          {resolvedIssues.length === 0 ? (
            <div className="text-center py-6 rounded-xl border border-ink-100 bg-ink-50/50">
              <ShieldCheck className="h-7 w-7 text-ink-300 mx-auto mb-1.5" />
              <p className="text-sm text-ink-500">Chưa áp dụng sửa chữa nào.</p>
            </div>
          ) : (
            <div className="space-y-2.5 max-h-60 overflow-y-auto ghost-scrollbar pr-1">
              {resolvedIssues.map((issue: Issue) => (
                <div key={issue.id} className="flex items-start gap-2.5 rounded-xl border border-ink-100 bg-ink-50/50 p-2.5">
                  <div className="h-7 w-7 rounded-lg bg-accent-100 text-accent-700 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-ink-800 truncate">{issue.ruleTitle}</p>
                    <p className="text-[11px] text-ink-500 mt-0.5">{issue.location.sectionLabel} · tr.{issue.location.page}</p>
                    {issue.autoChange && (
                      <div className="flex items-center gap-1.5 mt-1.5 text-[11px]">
                        <code className="rounded bg-white border border-ink-200 px-1.5 py-0.5 font-mono text-ink-500 line-through">{issue.autoChange.from}</code>
                        <ArrowRight className="h-3 w-3 text-ink-300 shrink-0" />
                        <code className="rounded bg-accent-50 border border-accent-200 px-1.5 py-0.5 font-mono text-accent-700">{issue.autoChange.to}</code>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Remaining issues table */}
      {remainingIssues.length > 0 && (
        <Card padding="md">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="h-4 w-4 text-warn-500" />
            <h4 className="text-sm font-bold text-ink-900">Vấn đề còn lại</h4>
            <span className="ml-auto text-xs font-semibold text-ink-500">{remainingIssues.length} cần xử lý</span>
          </div>
          <div className="overflow-x-auto -mx-1 px-1">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[10px] font-bold uppercase tracking-wide text-ink-400 border-b border-ink-100">
                  <th className="py-2 pr-3 font-bold">Vấn đề</th>
                  <th className="py-2 pr-3 font-bold">Mục</th>
                  <th className="py-2 pr-3 font-bold">Mức độ</th>
                  <th className="py-2 pr-3 font-bold">Loại sửa</th>
                  <th className="py-2 font-bold">Bước tiếp theo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {remainingIssues.map((issue: Issue) => (
                  <tr key={issue.id} className="hover:bg-ink-50/50">
                    <td className="py-2 pr-3">
                      <div className="text-xs font-bold text-ink-800">{issue.ruleTitle}</div>
                      <div className="text-[11px] text-ink-500 mt-0.5">{issue.category}</div>
                    </td>
                    <td className="py-2 pr-3 text-xs text-ink-600">{issue.location.sectionLabel}<br /><span className="text-ink-400">tr.{issue.location.page}</span></td>
                    <td className="py-2 pr-3">
                      <Badge tone={issue.severity === 'critical' ? 'danger' : issue.severity === 'major' ? 'warn' : issue.severity === 'minor' ? 'brand' : 'accent'}>
                        {issue.severity === 'critical' ? 'Nghiêm trọng' : issue.severity === 'major' ? 'Lớn' : issue.severity === 'minor' ? 'Nhỏ' : 'Gợi ý'}
                      </Badge>
                    </td>
                    <td className="py-2 pr-3">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-ink-600">
                        {issue.correctionKind === 'auto' && <Sparkles className="h-3 w-3 text-accent-500" />}
                        {issue.correctionKind === 'confirm' && <HelpCircle className="h-3 w-3 text-warn-500" />}
                        {issue.correctionKind === 'manual' && <Hand className="h-3 w-3 text-ink-400" />}
                        {issue.correctionKind === 'auto' ? 'Tự động' : issue.correctionKind === 'confirm' ? 'Xác nhận' : 'Thủ công'}
                      </span>
                    </td>
                    <td className="py-2 text-xs text-ink-600 max-w-xs">{issue.recommendation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </Modal>
  );
}

function Stat({ label, value, sub, tone }: { label: string; value: number; sub: string; tone: string }) {
  return (
    <div className="rounded-xl border border-ink-200 bg-white p-2.5 text-center">
      <div className="text-[10px] font-bold uppercase tracking-wide text-ink-400">{label}</div>
      <div className={`text-xl font-extrabold leading-none mt-1 ${tone}`}>{value}</div>
      <div className="text-[10px] text-ink-400 font-medium mt-0.5">{sub}</div>
    </div>
  );
}

function SummaryCard({ icon: Icon, value, label, tone }: { icon: typeof Gauge; value: number; label: string; tone: 'accent' | 'warn' | 'neutral' | 'ink' }) {
  const tones = {
    accent: 'bg-accent-50 text-accent-600 border-accent-200',
    warn: 'bg-warn-50 text-warn-600 border-warn-200',
    neutral: 'bg-ink-100 text-ink-600 border-ink-200',
    ink: 'bg-ink-900 text-white border-ink-900',
  };
  return (
    <div className={classNames('rounded-xl border p-3 flex items-center gap-3', tones[tone])}>
      <div className="h-8 w-8 rounded-lg bg-white/80 flex items-center justify-center shrink-0">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <div className="text-xl font-extrabold leading-none">{value}</div>
        <div className="text-[10px] font-semibold opacity-80 mt-0.5">{label}</div>
      </div>
    </div>
  );
}

function DownloadButton({ icon: Icon, title, subtitle, onClick, done }: { icon: typeof Gauge; title: string; subtitle: string; onClick: () => void; done: boolean }) {
  return (
    <button
      onClick={onClick}
      className={classNames(
        'w-full flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all',
        done ? 'border-accent-200 bg-accent-50' : 'border-ink-200 bg-white hover:border-brand-300 hover:bg-brand-50/40'
      )}
    >
      <div className={classNames('h-8 w-8 rounded-lg flex items-center justify-center shrink-0', done ? 'bg-accent-500 text-white' : 'bg-ink-100 text-ink-500')}>
        {done ? <CheckCircle2 className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-xs font-bold text-ink-900 truncate">{done ? 'Tải sẵn sàng' : title}</div>
        <div className="text-[11px] text-ink-500 truncate font-mono">{done ? 'Tệp tạo thành công' : subtitle}</div>
      </div>
      {done ? <CheckCircle2 className="h-4 w-4 text-accent-600 shrink-0" /> : <Download className="h-4 w-4 text-ink-400 shrink-0" />}
    </button>
  );
}
