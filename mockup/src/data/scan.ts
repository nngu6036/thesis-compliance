import type { CategoryStat, Issue, RegulationSet, ScanConfig, ScanResult, StructureNode, ThesisDocument } from '@/types';
import { getRegulations } from '@/data/regulations';
import { INITIAL_ISSUES, THESIS_FILE, THESIS_PAGES, THESIS_STRUCTURE } from '@/data/thesis';

export function buildDocument(): ThesisDocument {
  return {
    fileName: THESIS_FILE.fileName,
    fileSize: THESIS_FILE.fileSize,
    pageCount: THESIS_FILE.pageCount,
    wordCount: THESIS_FILE.wordCount,
    pages: THESIS_PAGES,
  };
}

export function buildStructure(): StructureNode[] {
  return THESIS_STRUCTURE.map((n) => ({ ...n, children: n.children?.map((c) => ({ ...c })) }));
}

export function cloneIssues(issues: Issue[]): Issue[] {
  return issues.map((i) => ({ ...i, location: { ...i.location }, autoChange: i.autoChange ? { ...i.autoChange } : undefined, manualSteps: i.manualSteps ? [...i.manualSteps] : undefined }));
}

export function computeStats(issues: Issue[]): CategoryStat[] {
  const order: CategoryStat['category'][] = [
    'Lề trang', 'Phông chữ', 'Giãn dòng', 'Tiêu đề', 'Đánh số trang',
    'Chú thích', 'Bảng biểu', 'Hình ảnh', 'Mục bắt buộc', 'Tài liệu tham khảo',
  ];
  const map = new Map<string, CategoryStat>();
  for (const cat of order) {
    map.set(cat, { category: cat, total: 0, critical: 0, major: 0, minor: 0, suggestion: 0 });
  }
  for (const i of issues) {
    const s = map.get(i.category);
    if (!s) continue;
    s.total += 1;
    s[i.severity] += 1;
  }
  return order.map((c) => map.get(c)!).filter((s) => s.total > 0);
}

export function computeScore(issues: Issue[], totalChecks: number): number {
  const weights: Record<string, number> = { critical: 18, major: 8, minor: 3, suggestion: 1 };
  let penalty = 0;
  for (const i of issues) {
    if (i.status === 'resolved' || i.status === 'skipped') continue;
    penalty += weights[i.severity] ?? 1;
  }
  const score = Math.max(0, Math.round(100 - (penalty / totalChecks) * 100));
  return Math.min(100, Math.max(0, score));
}

export function totalChecks(regulations: RegulationSet): number {
  return regulations.rules.length * 3;
}

export function createScanResult(config: ScanConfig, issues: Issue[]): ScanResult {
  const regulations = getRegulations(config.programme, config.year);
  const document = buildDocument();
  const structure = buildStructure();
  const tc = totalChecks(regulations);
  const openIssues = issues.filter((i) => i.status === 'open' || i.status === 'fixing');
  const score = computeScore(openIssues, tc);
  const passedChecks = tc - openIssues.length;
  return {
    runId: `run-${Date.now()}`,
    timestamp: Date.now(),
    score,
    totalChecks: tc,
    passedChecks,
    issues: cloneIssues(issues),
    structure,
    document,
    regulations,
    stats: computeStats(issues),
  };
}

export function initialIssues(): Issue[] {
  return cloneIssues(INITIAL_ISSUES);
}
