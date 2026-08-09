import { useState, type ComponentType } from 'react';
import { ChevronRight, FileText, Hash, Image, List, Table, BookOpen, Heading1, Type } from 'lucide-react';
import type { StructureNode } from '@/types';
import { classNames } from '@/lib/ui';

interface StructureTreeProps {
  nodes: StructureNode[];
  activeNodeId: string | null;
  issueMap: Map<string, string[]>;
  onSelect: (nodeId: string) => void;
}

const kindIcon: Record<string, ComponentType<{ className?: string }>> = {
  heading: Heading1,
  paragraph: Type,
  caption: Hash,
  table: Table,
  figure: Image,
  reference: BookOpen,
  'page-number': Hash,
  'front-matter': FileText,
  list: List,
};

function countIssues(node: StructureNode, issueMap: Map<string, string[]>): number {
  const own = issueMap.get(node.id)?.length ?? 0;
  const childIssues = (node.children ?? []).reduce((sum, c) => sum + countIssues(c, issueMap), 0);
  return own + childIssues;
}

function NodeRow({
  node,
  depth,
  activeNodeId,
  issueMap,
  onSelect,
}: {
  node: StructureNode;
  depth: number;
  activeNodeId: string | null;
  issueMap: Map<string, string[]>;
  onSelect: (nodeId: string) => void;
}) {
  const Icon = kindIcon[node.kind] ?? FileText;
  const issueCount = countIssues(node, issueMap);
  const hasIssues = issueCount > 0;
  const isActive = activeNodeId === node.id;
  const [expanded, setExpanded] = useState(true);

  return (
    <div>
      <button
        onClick={() => onSelect(node.id)}
        className={classNames(
          'w-full flex items-center gap-1.5 rounded-lg py-1.5 pr-2 text-left transition-colors group',
          isActive ? 'bg-brand-50' : 'hover:bg-ink-50'
        )}
        style={{ paddingLeft: depth * 14 + 6 }}
      >
        {node.children?.length ? (
          <ChevronRight
            className={classNames('h-3.5 w-3.5 shrink-0 text-ink-400 transition-transform', expanded && 'rotate-90')}
            onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }}
          />
        ) : (
          <span className="w-3.5 shrink-0" />
        )}
        <Icon className={classNames('h-3.5 w-3.5 shrink-0', isActive ? 'text-brand-600' : 'text-ink-400')} />
        <span className="flex-1 min-w-0">
          <span className={classNames('block text-xs truncate', isActive ? 'font-bold text-brand-700' : 'font-medium text-ink-700')}>
            {node.number && <span className="text-ink-400 mr-1">{node.number}</span>}
            {node.title}
          </span>
        </span>
        {hasIssues && (
          <span className="shrink-0 h-4 min-w-4 px-1 rounded-full bg-warn-100 text-warn-700 text-[10px] font-bold flex items-center justify-center">
            {issueCount}
          </span>
        )}
        <span className="shrink-0 text-[10px] text-ink-400 font-medium tabular-nums">tr.{node.page}</span>
      </button>
      {expanded && node.children?.map((child) => (
        <NodeRow key={child.id} node={child} depth={depth + 1} activeNodeId={activeNodeId} issueMap={issueMap} onSelect={onSelect} />
      ))}
    </div>
  );
}

export function StructureTree({ nodes, activeNodeId, issueMap, onSelect }: StructureTreeProps) {
  return (
    <div className="space-y-0.5">
      {nodes.map((node) => (
        <NodeRow key={node.id} node={node} depth={0} activeNodeId={activeNodeId} issueMap={issueMap} onSelect={onSelect} />
      ))}
    </div>
  );
}
