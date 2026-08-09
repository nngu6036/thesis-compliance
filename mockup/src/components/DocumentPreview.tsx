import { useEffect, useRef } from 'react';
import { FileText, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import type { DocLine, DocPage, Issue } from '@/types';
import { classNames } from '@/lib/ui';

interface DocumentPreviewProps {
  pages: DocPage[];
  issues: Issue[];
  activeIssueId: string | null;
  activeNodeId: string | null;
  onLineClick: (issueId: string) => void;
}

function issueForLine(line: DocLine, issues: Issue[]): Issue | undefined {
  if (!line.issueId) return undefined;
  return issues.find((i) => i.id === line.issueId);
}

function PageView({
  page,
  issues,
  activeIssueId,
  onLineClick,
  registerRef,
}: {
  page: DocPage;
  issues: Issue[];
  activeIssueId: string | null;
  onLineClick: (issueId: string) => void;
  registerRef: (page: number, el: HTMLDivElement | null) => void;
}) {
  return (
    <div ref={(el) => registerRef(page.number, el)} className="mb-5 scroll-mt-24" data-page={page.number}>
      <div className="flex items-center justify-between mb-2 px-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-ink-400">Trang {page.number}</span>
        <span className="text-[10px] font-medium text-ink-300">{page.footnote ? `· ${page.footnote}` : ''}</span>
      </div>
      <div className="bg-white rounded-lg border border-ink-200 shadow-soft p-6 sm:p-8 min-h-[280px] paper-grain">
        <div className="font-serif text-[13px] leading-relaxed text-ink-800 space-y-1">
          {page.lines.map((line, idx) => {
            const issue = issueForLine(line, issues);
            const isActive = issue && issue.id === activeIssueId;
            const isHighlighted = line.highlight;
            if (!line.text) return <div key={idx} className="h-3" />;
            return (
              <div
                key={idx}
                onClick={() => line.issueId && onLineClick(line.issueId)}
                className={classNames(
                  'leading-relaxed transition-colors',
                  line.center && 'text-center',
                  line.indent === 1 && 'pl-4',
                  line.indent === 2 && 'pl-8',
                  line.italic && 'italic',
                  line.bold && 'font-bold',
                  line.kind === 'heading' && 'font-sans font-bold text-[15px] text-ink-900 mt-3 mb-1',
                  line.kind === 'caption' && 'font-sans text-[11px] text-ink-500',
                  line.kind === 'reference' && 'text-[12px]',
                  line.kind === 'figure' && 'font-sans text-xs text-ink-400 border border-dashed border-ink-300 rounded-md py-6 my-2 text-center',
                  issue && 'cursor-pointer rounded',
                  isHighlighted && !isActive && 'bg-warn-100/70 -mx-1 px-1',
                  isActive && 'bg-brand-100 ring-2 ring-brand-400 -mx-1 px-1'
                )}
              >
                {line.text}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function DocumentPreview({ pages, issues, activeIssueId, activeNodeId, onLineClick }: DocumentPreviewProps) {
  const pageRefs = useRef<Map<number, HTMLDivElement>>(new Map());

  function registerRef(page: number, el: HTMLDivElement | null) {
    if (el) pageRefs.current.set(page, el);
    else pageRefs.current.delete(page);
  }

  // When an issue is selected, scroll to its page.
  useEffect(() => {
    if (!activeIssueId) return;
    const issue = issues.find((i) => i.id === activeIssueId);
    if (!issue) return;
    const el = pageRefs.current.get(issue.location.page);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [activeIssueId, issues]);

  // When a structure node is selected, scroll to its page.
  useEffect(() => {
    if (!activeNodeId) return;
    // find page from issues mapped to that node, else default
    const nodeIssue = issues.find((i) => i.location.nodeId === activeNodeId);
    const page = nodeIssue?.location.page ?? pages[0]?.number;
    const el = pageRefs.current.get(page);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [activeNodeId, issues, pages]);

  const activeIssue = issues.find((i) => i.id === activeIssueId);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-3 border-b border-ink-100 bg-white/70 sticky top-0 z-10 backdrop-blur rounded-t-2xl">
        <div className="flex items-center gap-2 min-w-0">
          <FileText className="h-4 w-4 text-ink-400 shrink-0" />
          <span className="text-sm font-bold text-ink-800 truncate">Xem trước tài liệu</span>
          <span className="hidden sm:inline text-xs text-ink-400">· {pages.length} trang hiển thị</span>
        </div>
        {activeIssue && (
          <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-700 bg-brand-50 border border-brand-200 rounded-full px-2.5 py-1">
            <MapPin className="h-3 w-3" />
            tr.{activeIssue.location.page}
          </div>
        )}
      </div>
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 bg-ink-50/40 ghost-scrollbar">
        {pages.map((page) => (
          <PageView
            key={page.number}
            page={page}
            issues={issues}
            activeIssueId={activeIssueId}
            onLineClick={onLineClick}
            registerRef={registerRef}
          />
        ))}
        <div className="flex items-center justify-center gap-2 text-xs text-ink-400 py-4">
          <ChevronLeft className="h-3.5 w-3.5" />
          Hết xem trước — {pages.length} / 42 trang đã hiển thị
          <ChevronRight className="h-3.5 w-3.5" />
        </div>
      </div>
    </div>
  );
}
