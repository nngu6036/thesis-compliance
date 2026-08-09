export type GuidelineStatus = 'draft' | 'in_review' | 'needs_changes' | 'published' | 'archived';

export interface GuidelineVersion {
  id: string; versionLabel: string; originalFilename: string; contentType: string;
  fileSize: number; sha256: string; status: GuidelineStatus; notes: string;
  reviewer: string | null; uploadedBy: string; uploadedAt: string;
  submittedAt: string | null; reviewedAt: string | null; publishedAt: string | null;
}

export interface Guideline {
  id: string; title: string; programme: string; thesisType: string; language: string;
  regulationYear: number; effectiveFrom: string | null; owner: string; description: string;
  currentStatus: GuidelineStatus; createdAt: string; updatedAt: string; versions: GuidelineVersion[];
}

export interface DashboardSummary {
  activeGuidelines: number; drafts: number; awaitingReview: number; publishedThisYear: number;
  recentGuidelines: Guideline[];
}

export interface AuditEvent {
  id: string; action: string; entityType: string; entityId: string; entityLabel: string;
  actor: string; detail: string; createdAt: string;
}

export interface UploadGuidelineInput {
  title: string; programme: string; thesisType: string; language: string; regulationYear: number;
  effectiveFrom: string; owner: string; reviewer: string; description: string;
  versionLabel: string; notes: string; file: File;
}

export const STATUS_LABELS: Record<GuidelineStatus, string> = {
  draft: 'Draft', in_review: 'In review', needs_changes: 'Needs changes',
  published: 'Active', archived: 'Archived',
};

export function readableBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
