export type Severity = 'critical' | 'major' | 'minor' | 'suggestion';
export type CorrectionKind = 'auto' | 'confirm' | 'manual';
export type IssueStatus = 'open' | 'fixing' | 'resolved' | 'skipped';

export interface OptionDef {
  id: string;
  label: string;
  description?: string;
}

export interface Programme extends OptionDef {
  thesisTypes: string[];
  languages: string[];
  years: string[];
}

export interface RegulationSummary {
  margins: string;
  font: string;
  lineSpacing: string;
  headings: string;
  pageNumbers: string;
  captions: string;
  paperSize: string;
}

export interface RegulationSet {
  programme: string;
  year: string;
  summary: RegulationSummary;
  rules: RegulationRule[];
}

export interface RegulationRule {
  id: string;
  category: string;
  title: string;
  requirement: string;
  source: string;
}

export type ElementKind =
  | 'heading'
  | 'paragraph'
  | 'caption'
  | 'table'
  | 'figure'
  | 'reference'
  | 'page-number'
  | 'front-matter'
  | 'list';

export interface StructureNode {
  id: string;
  kind: ElementKind;
  level: number;
  number: string;
  title: string;
  page: number;
  children?: StructureNode[];
  issues?: string[];
}

export interface Issue {
  id: string;
  category: IssueCategory;
  ruleId: string;
  ruleTitle: string;
  severity: Severity;
  correctionKind: CorrectionKind;
  status: IssueStatus;
  confidence: number;
  location: {
    nodeId: string;
    sectionLabel: string;
    page: number;
    preview: string;
  };
  current: string;
  required: string;
  recommendation: string;
  manualSteps?: string[];
  autoChange?: AutoChange;
  regulationSource: string;
}

export type IssueCategory =
  | 'Lề trang'
  | 'Phông chữ'
  | 'Giãn dòng'
  | 'Tiêu đề'
  | 'Đánh số trang'
  | 'Chú thích'
  | 'Bảng biểu'
  | 'Hình ảnh'
  | 'Mục bắt buộc'
  | 'Tài liệu tham khảo';

export interface AutoChange {
  field: string;
  from: string;
  to: string;
}

export interface DocLine {
  text: string;
  kind?: ElementKind;
  level?: number;
  number?: string;
  indent?: number;
  italic?: boolean;
  bold?: boolean;
  center?: boolean;
  page?: number;
  issueId?: string;
  highlight?: boolean;
}

export interface DocPage {
  number: number;
  lines: DocLine[];
  footnote?: string;
}

export interface ThesisDocument {
  fileName: string;
  fileSize: string;
  pageCount: number;
  wordCount: number;
  pages: DocPage[];
}

export interface ScanConfig {
  programme: string;
  programmeLabel: string;
  thesisType: string;
  language: string;
  year: string;
  fileName: string;
  fileSize: string;
}

export interface ScanResult {
  runId: string;
  timestamp: number;
  score: number;
  totalChecks: number;
  passedChecks: number;
  issues: Issue[];
  structure: StructureNode[];
  document: ThesisDocument;
  regulations: RegulationSet;
  stats: CategoryStat[];
}

export interface CategoryStat {
  category: IssueCategory;
  total: number;
  critical: number;
  major: number;
  minor: number;
  suggestion: number;
}
