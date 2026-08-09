import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LucideArrowLeft, LucideCalendarDays, LucideCheck, LucideFileCheck2, LucideFileText,
  LucideInfo, LucideLockKeyhole, LucideUploadCloud, LucideX } from '@lucide/angular';
import { ApiService } from '../core/api.service';
import { readableBytes, UploadGuidelineInput } from '../core/models';

@Component({ selector: 'app-upload-guideline', standalone: true,
  imports: [ReactiveFormsModule, RouterLink, LucideArrowLeft, LucideCalendarDays, LucideCheck,
    LucideFileCheck2, LucideFileText, LucideInfo, LucideLockKeyhole, LucideUploadCloud, LucideX],
  template: `
  <div class="page upload-page">
    <a routerLink="/guidelines" class="back-link"><svg lucideArrowLeft [size]="17"></svg> Back to guideline library</a>
    <section class="page-heading"><span class="eyebrow">Guided source entry</span><h1>Upload a formatting guideline</h1><p>Create a governed record and preserve the authoritative source as an immutable version.</p></section>
    <section class="upload-steps" aria-label="Upload progress"><div class="upload-step active"><span>1</span><div><strong>Source & identity</strong><small>File and applicability</small></div></div><div class="upload-step"><span>2</span><div><strong>Review</strong><small>Confirm metadata</small></div></div><div class="upload-step"><span>3</span><div><strong>Complete</strong><small>Save draft record</small></div></div></section>
    <form class="upload-layout" [formGroup]="form" (ngSubmit)="submit()">
      <div class="form-stack">
        <section class="panel form-panel"><div class="form-section-heading"><span class="section-number">01</span><div><h2>Authoritative source</h2><p>Attach the approved document. The original file will never be overwritten.</p></div></div>
          <div class="drop-zone" [class.has-file]="selectedFile()" [class.invalid]="fileError()" (dragover)="allowDrop($event)" (drop)="dropFile($event)">
            <input #fileInput aria-label="Source file" type="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" (change)="selectFromInput($event)" />
            @if (selectedFile(); as file) { <span class="drop-icon success"><svg lucideFileCheck2 [size]="31"></svg></span><div class="selected-file"><strong>{{ file.name }}</strong><span>{{ readableBytes(file.size) }} · Ready to upload</span></div><button type="button" class="icon-button remove-file" aria-label="Remove selected file" (click)="clearFile()"><svg lucideX [size]="19"></svg></button> }
            @else { <span class="drop-icon"><svg lucideUploadCloud [size]="32"></svg></span><div><strong>Drop the guideline here</strong><span>or select an approved PDF or DOCX file</span></div><button type="button" class="button button-secondary" (click)="fileInput.click()">Choose file</button><small>Maximum 20 MB · password-protected files are not supported</small> }
          </div>@if (fileError()) { <p class="field-error">{{ fileError() }}</p> }
        </section>
        <section class="panel form-panel"><div class="form-section-heading"><span class="section-number">02</span><div><h2>Guideline identity</h2><p>These fields control where the source applies and how administrators find it.</p></div></div><div class="form-grid">
          <label class="field field-wide"><span>Guideline title <b>*</b></span><input formControlName="title" placeholder="e.g. HMU Thesis Formatting Regulation 2026" /></label>
          <label class="field"><span>Programme <b>*</b></span><select formControlName="programme"><option value="">Select programme</option><option>Ophthalmology</option><option>Medicine</option><option>Nursing</option><option>Public Health</option><option>University-wide</option></select></label>
          <label class="field"><span>Thesis type <b>*</b></span><select formControlName="thesisType"><option value="">Select thesis type</option><option>Postgraduate thesis</option><option>Master dissertation</option><option>Doctoral thesis</option><option>Clinical case thesis</option><option>All thesis types</option></select></label>
          <label class="field"><span>Language <b>*</b></span><select formControlName="language"><option>Vietnamese</option><option>English</option><option>Bilingual</option></select></label>
          <label class="field"><span>Regulation year <b>*</b></span><input type="number" min="2000" max="2100" formControlName="regulationYear" /></label>
          <label class="field"><span>Version label <b>*</b></span><input formControlName="versionLabel" placeholder="v1.0" /></label>
          <label class="field"><span>Effective from</span><div class="input-with-icon"><svg lucideCalendarDays [size]="17"></svg><input type="date" formControlName="effectiveFrom" /></div></label>
          <label class="field field-wide"><span>Description</span><textarea rows="3" formControlName="description" placeholder="Purpose, scope, and any important applicability notes"></textarea></label>
        </div></section>
        <section class="panel form-panel"><div class="form-section-heading"><span class="section-number">03</span><div><h2>Ownership & review</h2><p>Record who maintains the guideline and who may approve this version.</p></div></div><div class="form-grid">
          <label class="field"><span>Source owner <b>*</b></span><input formControlName="owner" placeholder="Academic Affairs Office" /></label>
          <label class="field"><span>Assigned reviewer <b>*</b></span><select formControlName="reviewer"><option value="">Select reviewer</option><option>Dr. Lan Pham</option><option>Assoc. Prof. Mai Do</option><option>Prof. Anh Nguyen</option></select></label>
          <label class="field field-wide"><span>Version notes</span><textarea rows="3" formControlName="notes" placeholder="Summarise what changed or why this source is being added"></textarea></label>
        </div></section>
      </div>
      <aside class="upload-side"><section class="panel summary-card sticky-card"><span class="section-kicker">Draft summary</span><h2>Ready to create?</h2><dl class="summary-list"><div><dt>Source</dt><dd>{{ selectedFile()?.name || 'Not attached' }}</dd></div><div><dt>Programme</dt><dd>{{ form.controls.programme.value || 'Not selected' }}</dd></div><div><dt>Version</dt><dd>{{ form.controls.versionLabel.value || 'Not entered' }}</dd></div><div><dt>Reviewer</dt><dd>{{ form.controls.reviewer.value || 'Not selected' }}</dd></div></dl>
        <ul class="validation-list"><li [class.done]="selectedFile()"><span><svg lucideCheck [size]="14"></svg></span> Source file attached</li><li [class.done]="form.controls.programme.valid"><span><svg lucideCheck [size]="14"></svg></span> Applicability assigned</li><li [class.done]="form.controls.owner.valid"><span><svg lucideCheck [size]="14"></svg></span> Source owner recorded</li><li [class.done]="form.controls.reviewer.valid"><span><svg lucideCheck [size]="14"></svg></span> Reviewer selected</li></ul>
        @if (uploading()) { <div class="upload-progress"><div><span>Securing source file…</span><strong>{{ uploadProgress() }}%</strong></div><div class="progress-track"><span [style.width.%]="uploadProgress()"></span></div></div> }
        <button type="submit" class="button button-primary button-full" [disabled]="uploading()"><svg lucideFileText [size]="18"></svg>{{ uploading() ? 'Creating record…' : 'Create draft guideline' }}</button><a routerLink="/guidelines" class="button button-quiet button-full">Cancel</a>
        <div class="security-note"><svg lucideLockKeyhole [size]="17"></svg><p><strong>Immutable source</strong><span>Later replacements are stored as new versions with checksums and audit events.</span></p></div>
      </section><section class="information-card"><svg lucideInfo [size]="19"></svg><p><strong>Approval remains human-controlled.</strong><span>Uploading creates a draft. It does not make the guideline active.</span></p></section></aside>
    </form>
  </div>`, changeDetection: ChangeDetectionStrategy.OnPush })
export class UploadGuidelineComponent {
  readonly selectedFile = signal<File | null>(null); readonly fileError = signal('');
  readonly uploading = signal(false); readonly uploadProgress = signal(0); readonly readableBytes = readableBytes;
  readonly form = this.formBuilder.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(180)]],
    programme: ['', Validators.required], thesisType: ['', Validators.required], language: ['Vietnamese', Validators.required],
    regulationYear: [new Date().getFullYear(), [Validators.required, Validators.min(2000), Validators.max(2100)]],
    effectiveFrom: [''], owner: ['Academic Affairs Office', [Validators.required, Validators.maxLength(120)]],
    reviewer: ['', Validators.required], description: ['', Validators.maxLength(2000)],
    versionLabel: ['v1.0', [Validators.required, Validators.pattern(/^v?\d+(\.\d+){0,2}$/i)]], notes: ['', Validators.maxLength(2000)],
  });
  constructor(private readonly formBuilder: FormBuilder, private readonly api: ApiService, private readonly router: Router) {}
  allowDrop(event: DragEvent): void { event.preventDefault(); }
  dropFile(event: DragEvent): void { event.preventDefault(); const file = event.dataTransfer?.files.item(0); if (file) this.acceptFile(file); }
  selectFromInput(event: Event): void { const input = event.target as HTMLInputElement; const file = input.files?.item(0); if (file) this.acceptFile(file); input.value = ''; }
  clearFile(): void { this.selectedFile.set(null); this.fileError.set(''); }
  submit(): void { const file = this.selectedFile(); if (!file) this.fileError.set('Attach an authoritative PDF or DOCX source file.'); if (this.form.invalid || !file) { this.form.markAllAsTouched(); return; } this.uploading.set(true); this.uploadProgress.set(22); window.setTimeout(() => this.uploadProgress.set(56), 220); window.setTimeout(() => this.uploadProgress.set(78), 520); const payload: UploadGuidelineInput = { ...this.form.getRawValue(), file }; this.api.uploadGuideline(payload).subscribe({ next: (g) => { this.uploadProgress.set(100); window.setTimeout(() => void this.router.navigate(['/guidelines', g.id]), 240); }, error: () => { this.uploading.set(false); this.fileError.set('The upload could not be completed. Please try again.'); } }); }
  private acceptFile(file: File): void { const ext = file.name.toLowerCase().split('.').pop(); if (!['pdf','docx'].includes(ext ?? '')) { this.selectedFile.set(null); this.fileError.set('Only PDF and DOCX guideline files are accepted.'); return; } if (file.size > 20 * 1024 * 1024) { this.selectedFile.set(null); this.fileError.set('The selected file exceeds the 20 MB upload limit.'); return; } this.selectedFile.set(file); this.fileError.set(''); }
}
