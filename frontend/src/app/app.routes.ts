import { Routes } from '@angular/router';
import { AuditComponent } from './pages/audit.component';
import { DashboardComponent } from './pages/dashboard.component';
import { GuidelineDetailComponent } from './pages/guideline-detail.component';
import { GuidelinesComponent } from './pages/guidelines.component';
import { ReviewQueueComponent } from './pages/review-queue.component';
import { RuleProfilesComponent } from './pages/rule-profiles.component';
import { SettingsComponent } from './pages/settings.component';
import { ShellComponent } from './pages/shell.component';
import { UploadGuidelineComponent } from './pages/upload-guideline.component';
import { LoginComponent } from './pages/login.component';
import { ForgotPasswordComponent } from './pages/forgot-password.component';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent, title: 'Sign in' },
  { path: 'forgot-password', component: ForgotPasswordComponent, title: 'Forgot password' },
  {
  path: '', component: ShellComponent, canActivate: [authGuard], children: [
    { path: '', pathMatch: 'full', redirectTo: 'guidelines' },
    { path: 'dashboard', component: DashboardComponent, title: 'Dashboard' },
    { path: 'guidelines', component: GuidelinesComponent, title: 'Guideline Library' },
    { path: 'guidelines/new', component: UploadGuidelineComponent, title: 'Upload Guideline' },
    { path: 'guidelines/:id', component: GuidelineDetailComponent, title: 'Guideline Detail' },
    { path: 'rule-profiles', component: RuleProfilesComponent, title: 'Rule Profiles' },
    { path: 'review', component: ReviewQueueComponent, title: 'Review Queue' },
    { path: 'audit', component: AuditComponent, title: 'Audit History' },
    { path: 'settings', component: SettingsComponent, title: 'Settings' },
  ],
}, { path: '**', redirectTo: 'guidelines' }];
