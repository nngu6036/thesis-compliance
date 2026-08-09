import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Issue, ScanConfig, ScanResult } from '@/types';
import { createScanResult, initialIssues } from '@/data/scan';

export type CorrectionAction = 'auto' | 'confirm' | 'skip';

export interface IssueFilter {
  severities: string[];
  categories: string[];
  correctionKinds: string[];
  statuses: string[];
  search: string;
}

export interface ReviewState {
  config: ScanConfig | null;
  baseline: ScanResult | null;
  current: ScanResult | null;
  previous: ScanResult | null;
  appliedCount: number;
  isRescanning: boolean;
  setConfig: (config: ScanConfig) => void;
  runScan: () => ScanResult;
  getActiveIssues: () => Issue[];
  applyCorrection: (issueId: string, action: CorrectionAction) => void;
  applyBulk: (ids: string[], action: CorrectionAction) => void;
  rescan: () => void;
  reset: () => void;
}

const defaultFilter: IssueFilter = {
  severities: [],
  categories: [],
  correctionKinds: [],
  statuses: [],
  search: '',
};

const ReviewContext = createContext<ReviewState | null>(null);

export function ReviewProvider({ children }: { children: ReactNode }) {
  const [config, setConfigState] = useState<ScanConfig | null>(null);
  const [baseline, setBaseline] = useState<ScanResult | null>(null);
  const [current, setCurrent] = useState<ScanResult | null>(null);
  const [previous, setPrevious] = useState<ScanResult | null>(null);
  const [appliedCount, setAppliedCount] = useState(0);
  const [isRescanning, setIsRescanning] = useState(false);

  const setConfig = useCallback((cfg: ScanConfig) => {
    setConfigState(cfg);
  }, []);

  const runScan = useCallback((): ScanResult => {
    const issues = initialIssues();
    const result = createScanResult(config!, issues);
    setBaseline(result);
    setCurrent(result);
    setPrevious(null);
    setAppliedCount(0);
    return result;
  }, [config]);

  const getActiveIssues = useCallback((): Issue[] => {
    if (!current) return [];
    return current.issues;
  }, [current]);

  const applyCorrection = useCallback((issueId: string, action: CorrectionAction) => {
    setCurrent((prev) => {
      if (!prev) return prev;
      const issues = prev.issues.map((i) => {
        if (i.id !== issueId) return i;
        if (action === 'skip') return { ...i, status: 'skipped' as const };
        if (action === 'auto') return { ...i, status: 'resolved' as const };
        return { ...i, status: 'resolved' as const };
      });
      const openIssues = issues.filter((i) => i.status === 'open' || i.status === 'fixing');
      const score = computeLiveScore(openIssues, prev.totalChecks);
      return { ...prev, issues, score, passedChecks: prev.totalChecks - openIssues.length, stats: recomputeStats(issues) };
    });
    if (action !== 'skip') setAppliedCount((c) => c + 1);
  }, []);

  const applyBulk = useCallback((ids: string[], action: CorrectionAction) => {
    setCurrent((prev) => {
      if (!prev) return prev;
      const idSet = new Set(ids);
      let changed = 0;
      const issues = prev.issues.map((i) => {
        if (!idSet.has(i.id)) return i;
        if (action === 'skip') return { ...i, status: 'skipped' as const };
        changed += 1;
        return { ...i, status: 'resolved' as const };
      });
      const openIssues = issues.filter((i) => i.status === 'open' || i.status === 'fixing');
      const score = computeLiveScore(openIssues, prev.totalChecks);
      if (action !== 'skip') setAppliedCount((c) => c + changed);
      return { ...prev, issues, score, passedChecks: prev.totalChecks - openIssues.length, stats: recomputeStats(issues) };
    });
  }, []);

  const rescan = useCallback(() => {
    if (!current) return;
    setIsRescanning(true);
    setPrevious(current);
    window.setTimeout(() => {
      setCurrent((prev) => {
        if (!prev) return prev;
        const issues = prev.issues.map((i) =>
          i.status === 'resolved' || i.status === 'skipped'
            ? { ...i, status: 'resolved' as const }
            : { ...i, status: 'open' as const }
        );
        const openIssues = issues.filter((i) => i.status === 'open');
        const score = computeLiveScore(openIssues, prev.totalChecks);
        return { ...prev, runId: `run-${Date.now()}`, timestamp: Date.now(), issues, score, passedChecks: prev.totalChecks - openIssues.length, stats: recomputeStats(issues) };
      });
      setIsRescanning(false);
    }, 2600);
  }, [current]);

  const reset = useCallback(() => {
    setConfigState(null);
    setBaseline(null);
    setCurrent(null);
    setPrevious(null);
    setAppliedCount(0);
    setIsRescanning(false);
  }, []);

  const value = useMemo<ReviewState>(
    () => ({
      config,
      baseline,
      current,
      previous,
      appliedCount,
      isRescanning,
      setConfig,
      runScan,
      getActiveIssues,
      applyCorrection,
      applyBulk,
      rescan,
      reset,
    }),
    [config, baseline, current, previous, appliedCount, isRescanning, setConfig, runScan, getActiveIssues, applyCorrection, applyBulk, rescan, reset]
  );

  return <ReviewContext.Provider value={value}>{children}</ReviewContext.Provider>;
}

export function useReview(): ReviewState {
  const ctx = useContext(ReviewContext);
  if (!ctx) throw new Error('useReview must be used within ReviewProvider');
  return ctx;
}

export const DEFAULT_FILTER: IssueFilter = defaultFilter;

export function computeLiveScore(openIssues: Issue[], totalChecks: number): number {
  const weights: Record<string, number> = { critical: 18, major: 8, minor: 3, suggestion: 1 };
  let penalty = 0;
  for (const i of openIssues) penalty += weights[i.severity] ?? 1;
  return Math.min(100, Math.max(0, Math.round(100 - (penalty / totalChecks) * 100)));
}

function recomputeStats(issues: Issue[]): import('@/types').CategoryStat[] {
  const order: Issue['category'][] = ['Lề trang', 'Phông chữ', 'Giãn dòng', 'Tiêu đề', 'Đánh số trang', 'Chú thích', 'Bảng biểu', 'Hình ảnh', 'Mục bắt buộc', 'Tài liệu tham khảo'];
  const map = new Map<string, import('@/types').CategoryStat>();
  for (const cat of order) map.set(cat, { category: cat, total: 0, critical: 0, major: 0, minor: 0, suggestion: 0 });
  for (const i of issues) {
    const s = map.get(i.category);
    if (!s) continue;
    s.total += 1;
    s[i.severity] += 1;
  }
  return order.map((c) => map.get(c)!).filter((s) => s.total > 0);
}
