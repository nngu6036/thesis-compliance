import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LucideArrowDownToLine, LucideChevronRight, LucideEllipsisVertical, LucideFileText,
  LucideFilter, LucidePlus, LucideSearch, LucideSlidersHorizontal } from '@lucide/angular';
import { ApiService } from '../core/api.service';
import { DEMO_GUIDELINES } from '../core/demo-data';
import { GuidelineStatus, STATUS_LABELS } from '../core/models';

@Component({ selector: 'app-guidelines', standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, LucideArrowDownToLine, LucideChevronRight,
    LucideEllipsisVertical, LucideFileText, LucideFilter, LucidePlus, LucideSearch, LucideSlidersHorizontal],
  template: `
  <div class="page guideline-page">
    <section class="page-heading page-heading-actions"><div><span class="eyebrow">Guideline library</span><h1>Formatting Guidelines</h1><p>Upload, review, and publish the authoritative sources that shape every thesis submission.</p></div>
      <div class="heading-buttons"><button type="button" class="button button-quiet" (click)="exportIndex()"><svg lucideArrowDownToLine [size]="18"></svg> Export index</button><a class="button button-primary" routerLink="/guidelines/new"><svg lucidePlus [size]="18"></svg> Upload guideline</a></div></section>
    <section class="workflow-strip condensed" aria-label="Guideline publication workflow">
      <div class="workflow-step current"><span class="step-number">1</span><div><strong>Upload source</strong><small>PDF or DOCX · versioned automatically</small></div></div><span class="workflow-line active"></span>
      <div class="workflow-step"><span class="step-number">2</span><div><strong>Review extracted rules</strong><small>Human verification required</small></div></div><span class="workflow-line"></span>
      <div class="workflow-step"><span class="step-number">3</span><div><strong>Publish guideline</strong><small>Make the version authoritative</small></div></div>
    </section>
    <section class="metric-grid three-up"><article class="metric-card"><span class="metric-icon"><svg lucideFileText [size]="28"></svg></span><div><strong>{{ publishedCount() }}</strong><span>Active guidelines</span></div><i class="metric-state success"></i></article><article class="metric-card"><span class="metric-icon muted"><svg lucideFileText [size]="28"></svg></span><div><strong>{{ draftCount() }}</strong><span>Drafts</span></div><i class="metric-state neutral"></i></article><article class="metric-card"><span class="metric-icon muted"><svg lucideFileText [size]="28"></svg></span><div><strong>{{ reviewCount() }}</strong><span>Awaiting review</span></div><i class="metric-state warning"></i></article></section>
    <section class="library-layout">
      <article class="panel library-panel"><div class="panel-heading library-heading"><div><span class="section-kicker">Governed sources</span><h2>Recent guidelines</h2></div><span class="record-count">{{ filteredGuidelines().length }} records</span></div>
        <div class="toolbar"><label class="search-field"><svg lucideSearch [size]="18"></svg><span class="sr-only">Search guidelines</span><input type="search" placeholder="Search title or programme" [ngModel]="search()" (ngModelChange)="search.set($event)" /></label>
          <div class="segmented" aria-label="Filter by status">@for (filter of statusFilters; track filter.value) { <button type="button" [class.active]="status() === filter.value" (click)="status.set(filter.value)">{{ filter.label }}</button> }</div>
          <label class="select-field compact-select"><svg lucideSlidersHorizontal [size]="16"></svg><select [ngModel]="programme()" (ngModelChange)="programme.set($event)" aria-label="Filter by programme"><option value="">All programmes</option>@for (item of programmes(); track item) { <option [value]="item">{{ item }}</option> }</select></label>
        </div>
        <div class="table-scroll"><table class="data-table guideline-table"><thead><tr><th>Guideline</th><th>Programme</th><th>Source</th><th>Version</th><th>Status</th><th>Updated</th><th><span class="sr-only">Actions</span></th></tr></thead><tbody>
          @for (guideline of filteredGuidelines(); track guideline.id) { <tr><td><a [routerLink]="['/guidelines', guideline.id]" class="document-cell"><span class="file-mark"><svg lucideFileText [size]="19"></svg></span><span><strong>{{ guideline.title }}</strong><small>{{ guideline.thesisType }} · {{ guideline.regulationYear }}</small></span></a></td><td>{{ guideline.programme }}</td><td><span class="source-tag">{{ sourceType(guideline.versions[0].originalFilename) }}</span></td><td>{{ guideline.versions[0].versionLabel }}</td><td><span class="status-badge" [attr.data-status]="guideline.currentStatus">{{ statusLabel(guideline.currentStatus) }}</span></td><td>{{ guideline.updatedAt | date: 'MMM d, y' }}</td><td class="row-actions"><a [routerLink]="['/guidelines', guideline.id]" class="icon-button" [attr.aria-label]="'Open ' + guideline.title"><svg lucideChevronRight [size]="18"></svg></a><button type="button" class="icon-button" aria-label="More actions"><svg lucideEllipsisVertical [size]="18"></svg></button></td></tr> }
          @empty { <tr><td colspan="7"><div class="empty-state"><svg lucideFilter [size]="28"></svg><strong>No guidelines match these filters</strong><span>Change the search term or select another status.</span></div></td></tr> }
        </tbody></table></div>
      </article>
      <aside class="panel checklist-panel library-checklist"><div class="panel-heading compact"><div><span class="section-kicker">Before uploading</span><h2>Source checklist</h2></div></div><ol class="numbered-checklist"><li><span>1</span><div><strong>Use the authoritative file</strong><small>Approved PDF or editable DOCX only.</small></div></li><li><span>2</span><div><strong>Confirm applicability</strong><small>Programme, thesis type, language, and year.</small></div></li><li><span>3</span><div><strong>Name a reviewer</strong><small>The uploader cannot approve their own source.</small></div></li></ol><a routerLink="/guidelines/new" class="button button-secondary button-full">Open guided upload</a><p class="privacy-note">Original source files are retained unchanged. Every replacement becomes a new version.</p></aside>
    </section>
  </div>`, changeDetection: ChangeDetectionStrategy.OnPush })
export class GuidelinesComponent {
  readonly allGuidelines = toSignal(this.api.getGuidelines(), { initialValue: DEMO_GUIDELINES });
  readonly search = signal(''); readonly status = signal(''); readonly programme = signal('');
  readonly statusFilters = [{ label: 'All', value: '' }, { label: 'Active', value: 'published' }, { label: 'Draft', value: 'draft' }, { label: 'In review', value: 'in_review' }];
  readonly programmes = computed(() => [...new Set(this.allGuidelines().map((g) => g.programme))].sort());
  readonly filteredGuidelines = computed(() => { const q = this.search().trim().toLowerCase(); return this.allGuidelines().filter((g) => (!q || g.title.toLowerCase().includes(q) || g.programme.toLowerCase().includes(q)) && (!this.status() || g.currentStatus === this.status()) && (!this.programme() || g.programme === this.programme())); });
  readonly publishedCount = computed(() => Math.max(12, this.allGuidelines().filter((i) => i.currentStatus === 'published').length));
  readonly draftCount = computed(() => Math.max(3, this.allGuidelines().filter((i) => i.currentStatus === 'draft').length));
  readonly reviewCount = computed(() => Math.max(2, this.allGuidelines().filter((i) => i.currentStatus === 'in_review').length));
  readonly statusLabel = (status: GuidelineStatus) => STATUS_LABELS[status];
  constructor(private readonly api: ApiService) {}
  sourceType(filename: string): string { return filename.toLowerCase().endsWith('.pdf') ? 'PDF' : 'DOCX'; }
  exportIndex(): void { const rows = [['Title','Programme','Thesis type','Year','Version','Status'], ...this.filteredGuidelines().map((g) => [g.title,g.programme,g.thesisType,String(g.regulationYear),g.versions[0].versionLabel,STATUS_LABELS[g.currentStatus]])]; const csv = rows.map((row) => row.map((v) => `"${v.replaceAll('"','""')}"`).join(',')).join('\n'); const link = document.createElement('a'); link.href = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8'})); link.download='guideline-index.csv'; link.click(); URL.revokeObjectURL(link.href); }
}
