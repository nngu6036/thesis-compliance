import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { LucideArrowRight, LucideBookOpenCheck, LucideCheck, LucideCircleDashed, LucideClock3,
  LucideFileClock, LucideFilePenLine, LucideFileText, LucidePlus, LucideUpload } from '@lucide/angular';
import { ApiService } from '../core/api.service';
import { DEMO_SUMMARY } from '../core/demo-data';
import { STATUS_LABELS } from '../core/models';

@Component({ selector: 'app-dashboard', standalone: true,
  imports: [CommonModule, RouterLink, LucideArrowRight, LucideBookOpenCheck, LucideCheck,
    LucideCircleDashed, LucideClock3, LucideFileClock, LucideFilePenLine, LucideFileText, LucidePlus, LucideUpload],
  template: `
  <div class="page dashboard-page">
    <section class="page-heading page-heading-actions"><div><span class="eyebrow">Administration overview</span><h1>Guideline governance</h1><p>Manage the source documents that define every thesis-formatting rule.</p></div>
      <a class="button button-primary" routerLink="/guidelines/new"><svg lucidePlus [size]="18"></svg> Upload guideline</a></section>
    <section class="workflow-strip" aria-label="Guideline publication workflow">
      <div class="workflow-step complete"><span class="step-number"><svg lucideCheck [size]="17"></svg></span><div><strong>Upload source</strong><small>PDF or DOCX · versioned</small></div></div><span class="workflow-line active"></span>
      <div class="workflow-step current"><span class="step-number">2</span><div><strong>Review metadata</strong><small>Assign owner and reviewer</small></div></div><span class="workflow-line"></span>
      <div class="workflow-step"><span class="step-number">3</span><div><strong>Publish guideline</strong><small>Activate for rule extraction</small></div></div>
    </section>
    <section class="metric-grid">
      <article class="metric-card"><span class="metric-icon"><svg lucideBookOpenCheck [size]="27"></svg></span><div><strong>{{ summary().activeGuidelines }}</strong><span>Active guidelines</span></div><i class="metric-state success"></i></article>
      <article class="metric-card"><span class="metric-icon"><svg lucideFilePenLine [size]="27"></svg></span><div><strong>{{ summary().drafts }}</strong><span>Drafts</span></div><i class="metric-state neutral"></i></article>
      <article class="metric-card"><span class="metric-icon"><svg lucideFileClock [size]="27"></svg></span><div><strong>{{ summary().awaitingReview }}</strong><span>Awaiting review</span></div><i class="metric-state warning"></i></article>
      <article class="metric-card"><span class="metric-icon"><svg lucideUpload [size]="27"></svg></span><div><strong>{{ summary().publishedThisYear }}</strong><span>Published this year</span></div><i class="metric-state info"></i></article>
    </section>
    <section class="dashboard-grid">
      <article class="panel recent-panel"><div class="panel-heading"><div><span class="section-kicker">Recently updated</span><h2>Guideline library</h2></div><a routerLink="/guidelines" class="text-link">View all <svg lucideArrowRight [size]="16"></svg></a></div>
        <div class="table-scroll"><table class="data-table"><thead><tr><th>Guideline</th><th>Programme</th><th>Version</th><th>Status</th><th>Updated</th></tr></thead><tbody>
          @for (guideline of summary().recentGuidelines; track guideline.id) { <tr><td><a [routerLink]="['/guidelines', guideline.id]" class="document-cell"><span class="file-mark"><svg lucideFileText [size]="19"></svg></span><span><strong>{{ guideline.title }}</strong><small>{{ guideline.thesisType }}</small></span></a></td><td>{{ guideline.programme }}</td><td>{{ guideline.versions[0].versionLabel }}</td><td><span class="status-badge" [attr.data-status]="guideline.currentStatus">{{ statusLabel(guideline.currentStatus) }}</span></td><td>{{ guideline.updatedAt | date: 'MMM d, HH:mm' }}</td></tr> }
        </tbody></table></div></article>
      <aside class="panel checklist-panel"><div class="panel-heading compact"><div><span class="section-kicker">Next upload</span><h2>Readiness checklist</h2></div></div>
        <ul class="checklist"><li class="done"><span><svg lucideCheck [size]="16"></svg></span><div><strong>Source file ready</strong><small>PDF or DOCX, up to 20 MB</small></div></li><li class="done"><span><svg lucideCheck [size]="16"></svg></span><div><strong>Programme confirmed</strong><small>Ophthalmology</small></div></li><li><span><svg lucideCircleDashed [size]="17"></svg></span><div><strong>Reviewer selected</strong><small>Required before submission</small></div></li></ul>
        <div class="progress-block"><div><span>Upload readiness</span><strong>2 of 3</strong></div><div class="progress-track"><span style="width: 67%"></span></div></div><a routerLink="/guidelines/new" class="button button-secondary button-full">Start guided upload</a>
      </aside>
    </section>
    <section class="panel review-band"><div class="review-band-icon"><svg lucideClock3 [size]="24"></svg></div><div><span class="section-kicker">Review queue</span><h2>Two versions need an academic decision</h2><p>Confirm metadata and source authority before a guideline becomes available for rule extraction.</p></div><a routerLink="/review" class="button button-quiet">Open review queue <svg lucideArrowRight [size]="16"></svg></a></section>
  </div>`, changeDetection: ChangeDetectionStrategy.OnPush })
export class DashboardComponent {
  readonly summary = toSignal(this.api.getSummary(), { initialValue: DEMO_SUMMARY });
  readonly statusLabel = (status: keyof typeof STATUS_LABELS) => STATUS_LABELS[status];
  constructor(private readonly api: ApiService) {}
}
