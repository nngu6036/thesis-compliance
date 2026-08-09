import { AuditEvent, DashboardSummary, Guideline } from './models';

const now = new Date();
const hoursAgo = (hours: number) => new Date(now.getTime() - hours * 3600000).toISOString();

export const DEMO_GUIDELINES: Guideline[] = [
  {
    id: 'g-hmu-2026', title: 'HMU Thesis Formatting Regulation 2026', programme: 'Ophthalmology',
    thesisType: 'Postgraduate thesis', language: 'Vietnamese', regulationYear: 2026,
    effectiveFrom: '2026-01-01', owner: 'Academic Affairs Office',
    description: 'Official formatting requirements for postgraduate theses in the Department of Ophthalmology.',
    currentStatus: 'published', createdAt: hoursAgo(720), updatedAt: hoursAgo(2),
    versions: [
      { id: 'v-hmu-24', versionLabel: 'v2.4', originalFilename: 'HMU_Thesis_Regulation_2026.docx',
        contentType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        fileSize: 2488320, sha256: '47f1998a805a1fbef731a14dbf7aa35f4ce69f616199d767b51ff6bf97cc7598',
        status: 'published', notes: 'Approved margin and heading amendments included.', reviewer: 'Dr. Lan Pham',
        uploadedBy: 'Quang Nguyen', uploadedAt: hoursAgo(4), submittedAt: hoursAgo(3.5),
        reviewedAt: hoursAgo(2.5), publishedAt: hoursAgo(2) },
      { id: 'v-hmu-23', versionLabel: 'v2.3', originalFilename: 'HMU_Thesis_Regulation_2026_v2.3.pdf',
        contentType: 'application/pdf', fileSize: 1904640,
        sha256: '8c8f809a4f6e25138b8ad46f51e5fabccff52f45aecb5c8bed452c60ecdf6b93',
        status: 'archived', notes: 'Superseded after faculty review.', reviewer: 'Dr. Lan Pham',
        uploadedBy: 'Minh Tran', uploadedAt: hoursAgo(720), submittedAt: hoursAgo(700),
        reviewedAt: hoursAgo(680), publishedAt: hoursAgo(670) },
    ],
  },
  {
    id: 'g-postgrad-2025', title: 'Postgraduate Dissertation Manual 2025', programme: 'Nursing',
    thesisType: 'Master dissertation', language: 'Vietnamese', regulationYear: 2025,
    effectiveFrom: '2025-09-01', owner: 'Postgraduate Education Office',
    description: 'Faculty-wide submission and formatting manual.', currentStatus: 'in_review',
    createdAt: hoursAgo(180), updatedAt: hoursAgo(28), versions: [
      { id: 'v-postgrad-17', versionLabel: 'v1.7', originalFilename: 'Postgraduate_Dissertation_Manual_2025.pdf',
        contentType: 'application/pdf', fileSize: 3735552,
        sha256: 'f8b3f4db1c9351493f01aae99ac93894a0876fc3e21adee977645cf341f7f08f',
        status: 'in_review', notes: 'Awaiting confirmation of table-caption spacing.', reviewer: 'Assoc. Prof. Mai Do',
        uploadedBy: 'Quang Nguyen', uploadedAt: hoursAgo(30), submittedAt: hoursAgo(28),
        reviewedAt: null, publishedAt: null },
    ],
  },
  {
    id: 'g-case-addendum', title: 'Clinical Case Thesis Addendum', programme: 'Medicine',
    thesisType: 'Clinical case thesis', language: 'English', regulationYear: 2026,
    effectiveFrom: null, owner: 'Faculty Secretariat',
    description: 'Additional formatting rules for clinical case appendices.', currentStatus: 'draft',
    createdAt: hoursAgo(2000), updatedAt: hoursAgo(1990), versions: [
      { id: 'v-case-09', versionLabel: 'v0.9', originalFilename: 'Clinical_Case_Thesis_Addendum.docx',
        contentType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', fileSize: 842752,
        sha256: 'e81b36eef6ad3ca47463b749b018446f48ee95ca6a1c1906396f4485f17fb7ea',
        status: 'draft', notes: 'Initial data-entry draft.', reviewer: null, uploadedBy: 'Minh Tran',
        uploadedAt: hoursAgo(2000), submittedAt: null, reviewedAt: null, publishedAt: null },
    ],
  },
];

export const DEMO_SUMMARY: DashboardSummary = {
  activeGuidelines: 12, drafts: 3, awaitingReview: 2, publishedThisYear: 7,
  recentGuidelines: DEMO_GUIDELINES,
};

export const DEMO_AUDIT_EVENTS: AuditEvent[] = [
  { id: 'audit-1', action: 'guideline.published', entityType: 'guideline_version', entityId: 'v-hmu-24',
    entityLabel: 'HMU Thesis Formatting Regulation 2026 · v2.4', actor: 'Dr. Lan Pham',
    detail: 'Approved and published as the active guideline.', createdAt: hoursAgo(2) },
  { id: 'audit-2', action: 'review.submitted', entityType: 'guideline_version', entityId: 'v-postgrad-17',
    entityLabel: 'Postgraduate Dissertation Manual 2025 · v1.7', actor: 'Quang Nguyen',
    detail: 'Submitted to Assoc. Prof. Mai Do for review.', createdAt: hoursAgo(28) },
  { id: 'audit-3', action: 'guideline.created', entityType: 'guideline', entityId: 'g-case-addendum',
    entityLabel: 'Clinical Case Thesis Addendum', actor: 'Minh Tran',
    detail: 'Created a new draft guideline with source document v0.9.', createdAt: hoursAgo(2000) },
];
