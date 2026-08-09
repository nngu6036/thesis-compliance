import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { catchError, delay, map, Observable, of, tap } from 'rxjs';
import { AuditEvent, DashboardSummary, Guideline, GuidelineStatus, UploadGuidelineInput } from './models';
import { DEMO_AUDIT_EVENTS, DEMO_GUIDELINES, DEMO_SUMMARY } from './demo-data';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly baseUrl = '/api/v1';
  private demoGuidelines = [...DEMO_GUIDELINES];
  readonly connectionMode = signal<'checking' | 'live' | 'demonstration'>('checking');

  constructor(private readonly http: HttpClient) {}

  getSummary(): Observable<DashboardSummary> {
    return this.http.get<DashboardSummary>(`${this.baseUrl}/summary`).pipe(
      tap(() => this.connectionMode.set('live')),
      catchError(() => {
        this.connectionMode.set('demonstration');
        return of({ ...DEMO_SUMMARY, recentGuidelines: this.demoGuidelines.slice(0, 3) }).pipe(delay(180));
      }),
    );
  }

  getGuidelines(search = '', status = '', programme = ''): Observable<Guideline[]> {
    let params = new HttpParams();
    if (search) params = params.set('search', search);
    if (status) params = params.set('status', status);
    if (programme) params = params.set('programme', programme);
    return this.http.get<{ items: Guideline[] }>(`${this.baseUrl}/guidelines`, { params }).pipe(
      map((response) => response.items), tap(() => this.connectionMode.set('live')),
      catchError(() => {
        this.connectionMode.set('demonstration');
        const normalized = search.trim().toLowerCase();
        return of(this.demoGuidelines.filter((guideline) =>
          (!normalized || guideline.title.toLowerCase().includes(normalized) || guideline.programme.toLowerCase().includes(normalized)) &&
          (!status || guideline.currentStatus === status) && (!programme || guideline.programme === programme),
        )).pipe(delay(160));
      }),
    );
  }

  getGuideline(id: string): Observable<Guideline | undefined> {
    return this.http.get<Guideline>(`${this.baseUrl}/guidelines/${id}`).pipe(
      tap(() => this.connectionMode.set('live')),
      catchError(() => {
        this.connectionMode.set('demonstration');
        return of(this.demoGuidelines.find((guideline) => guideline.id === id)).pipe(delay(140));
      }),
    );
  }

  getAuditEvents(): Observable<AuditEvent[]> {
    return this.http.get<{ items: AuditEvent[] }>(`${this.baseUrl}/audit-events`).pipe(
      map((response) => response.items), tap(() => this.connectionMode.set('live')),
      catchError(() => { this.connectionMode.set('demonstration'); return of(DEMO_AUDIT_EVENTS).pipe(delay(160)); }),
    );
  }

  uploadGuideline(input: UploadGuidelineInput): Observable<Guideline> {
    const data = new FormData();
    data.set('file', input.file);
    Object.entries(input).forEach(([key, value]) => { if (key !== 'file') data.set(key, String(value ?? '')); });
    return this.http.post<Guideline>(`${this.baseUrl}/guidelines`, data).pipe(
      tap((guideline) => { this.connectionMode.set('live'); this.demoGuidelines = [guideline, ...this.demoGuidelines]; }),
      catchError(() => {
        this.connectionMode.set('demonstration');
        const id = `g-${Date.now()}`; const createdAt = new Date().toISOString();
        const guideline: Guideline = {
          id, title: input.title, programme: input.programme, thesisType: input.thesisType,
          language: input.language, regulationYear: input.regulationYear,
          effectiveFrom: input.effectiveFrom || null, owner: input.owner, description: input.description,
          currentStatus: 'draft', createdAt, updatedAt: createdAt, versions: [{
            id: `v-${Date.now()}`, versionLabel: input.versionLabel, originalFilename: input.file.name,
            contentType: input.file.type || 'application/octet-stream', fileSize: input.file.size,
            sha256: 'Calculated by the FastAPI service in live mode', status: 'draft', notes: input.notes,
            reviewer: input.reviewer, uploadedBy: 'Administrator', uploadedAt: createdAt,
            submittedAt: null, reviewedAt: null, publishedAt: null,
          }],
        };
        this.demoGuidelines = [guideline, ...this.demoGuidelines];
        return of(guideline).pipe(delay(900));
      }),
    );
  }

  updateVersionStatus(guidelineId: string, versionId: string, status: GuidelineStatus): Observable<Guideline> {
    return this.http.patch<Guideline>(`${this.baseUrl}/versions/${versionId}/status`, { status }).pipe(
      tap(() => this.connectionMode.set('live')),
      catchError(() => {
        this.connectionMode.set('demonstration');
        this.demoGuidelines = this.demoGuidelines.map((guideline) => guideline.id !== guidelineId ? guideline : ({
          ...guideline, currentStatus: status, updatedAt: new Date().toISOString(),
          versions: guideline.versions.map((version) => version.id === versionId ? { ...version, status } : version),
        }));
        return of(this.demoGuidelines.find((guideline) => guideline.id === guidelineId)!).pipe(delay(420));
      }),
    );
  }
}
