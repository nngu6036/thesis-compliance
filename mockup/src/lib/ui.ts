import type { Severity, CorrectionKind, IssueStatus } from '@/types';

export function classNames(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export const SEVERITY_META: Record<Severity, { label: string; color: string; bg: string; text: string; border: string; dot: string; ring: string }> = {
  critical: { label: 'Nghiêm trọng', color: 'danger', bg: 'bg-danger-50', text: 'text-danger-700', border: 'border-danger-200', dot: 'bg-danger-500', ring: 'ring-danger-200' },
  major: { label: 'Lớn', color: 'warn', bg: 'bg-warn-50', text: 'text-warn-700', border: 'border-warn-200', dot: 'bg-warn-500', ring: 'ring-warn-200' },
  minor: { label: 'Nhỏ', color: 'brand', bg: 'bg-brand-50', text: 'text-brand-700', border: 'border-brand-200', dot: 'bg-brand-500', ring: 'ring-brand-200' },
  suggestion: { label: 'Gợi ý', color: 'accent', bg: 'bg-accent-50', text: 'text-accent-700', border: 'border-accent-200', dot: 'bg-accent-500', ring: 'ring-accent-200' },
};

export const CORRECTION_META: Record<CorrectionKind, { label: string; short: string; icon: string; bg: string; text: string; border: string }> = {
  auto: { label: 'Sửa tự động', short: 'Tự động', icon: 'sparkles', bg: 'bg-accent-50', text: 'text-accent-700', border: 'border-accent-200' },
  confirm: { label: 'Cần xác nhận', short: 'Xác nhận', icon: 'help', bg: 'bg-warn-50', text: 'text-warn-700', border: 'border-warn-200' },
  manual: { label: 'Sửa thủ công', short: 'Thủ công', icon: 'hand', bg: 'bg-ink-100', text: 'text-ink-700', border: 'border-ink-200' },
};

export const STATUS_META: Record<IssueStatus, { label: string; bg: string; text: string; border: string; dot: string }> = {
  open: { label: 'Mở', bg: 'bg-ink-50', text: 'text-ink-600', border: 'border-ink-200', dot: 'bg-ink-400' },
  fixing: { label: 'Đang sửa', bg: 'bg-brand-50', text: 'text-brand-700', border: 'border-brand-200', dot: 'bg-brand-500' },
  resolved: { label: 'Đã xử lý', bg: 'bg-accent-50', text: 'text-accent-700', border: 'border-accent-200', dot: 'bg-accent-500' },
  skipped: { label: 'Đã bỏ qua', bg: 'bg-ink-100', text: 'text-ink-500', border: 'border-ink-200', dot: 'bg-ink-300' },
};

export function scoreColor(score: number): { text: string; bg: string; stroke: string; label: string } {
  if (score >= 85) return { text: 'text-accent-600', bg: 'bg-accent-500', stroke: '#10b981', label: 'Đạt chuẩn' };
  if (score >= 65) return { text: 'text-warn-600', bg: 'bg-warn-500', stroke: '#f59e0b', label: 'Cần chỉnh sửa' };
  return { text: 'text-danger-600', bg: 'bg-danger-500', stroke: '#ef4444', label: 'Không đạt' };
}

export function confidenceLabel(c: number): { label: string; color: string } {
  if (c >= 90) return { label: 'Rất cao', color: 'text-accent-600' };
  if (c >= 75) return { label: 'Cao', color: 'text-brand-600' };
  if (c >= 60) return { label: 'Trung bình', color: 'text-warn-600' };
  return { label: 'Thấp', color: 'text-ink-500' };
}

export function formatTimestamp(ts: number): string {
  return new Date(ts).toLocaleString('vi-VN', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit',
  });
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}
