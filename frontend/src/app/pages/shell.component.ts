import { ChangeDetectionStrategy, Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {
  LucideBell, LucideBookOpenText, LucideChevronDown, LucideCircleHelp, LucideClipboardCheck,
  LucideClock3, LucideFileText, LucideLayoutDashboard, LucideMenu, LucideSettings,
  LucideLogOut, LucideShieldCheck, LucideUserRound, LucideX,
} from '@lucide/angular';
import { ApiService } from '../core/api.service';
import { AuthService } from '../core/auth.service';
import { Router } from '@angular/router';
import { LanguageSwitcherComponent } from '../core/language-switcher.component';

@Component({
  selector: 'app-shell', standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LucideBell, LucideBookOpenText,
    LucideChevronDown, LucideCircleHelp, LucideClipboardCheck, LucideClock3, LucideFileText,
    LanguageSwitcherComponent, LucideLayoutDashboard, LucideLogOut, LucideMenu, LucideSettings, LucideShieldCheck, LucideUserRound, LucideX],
  template: `
    <div class="app-shell" [class.nav-open]="mobileNavigationOpen()">
      <aside class="sidebar" aria-label="Primary navigation">
        <div class="brand"><div class="brand-mark"><svg lucideFileText [size]="30"></svg></div>
          <div class="brand-name">Thesis Formatting<br />Administration</div>
          <button type="button" class="mobile-close icon-button" aria-label="Close navigation" (click)="mobileNavigationOpen.set(false)"><svg lucideX [size]="20"></svg></button>
        </div>
        <nav class="nav-list">
          <a routerLink="/dashboard" routerLinkActive="active" (click)="closeNavigation()"><svg lucideLayoutDashboard [size]="21"></svg><span>Dashboard</span></a>
          <a routerLink="/guidelines" routerLinkActive="active" (click)="closeNavigation()"><svg lucideBookOpenText [size]="21"></svg><span>Guidelines</span></a>
          <a routerLink="/rule-profiles" routerLinkActive="active" (click)="closeNavigation()"><svg lucideShieldCheck [size]="21"></svg><span>Rule Profiles</span></a>
          <a routerLink="/review" routerLinkActive="active" (click)="closeNavigation()"><svg lucideClipboardCheck [size]="21"></svg><span>Review Queue</span><span class="nav-count">2</span></a>
          <a routerLink="/audit" routerLinkActive="active" (click)="closeNavigation()"><svg lucideClock3 [size]="21"></svg><span>Audit History</span></a>
          <a routerLink="/settings" routerLinkActive="active" (click)="closeNavigation()"><svg lucideSettings [size]="21"></svg><span>Settings</span></a>
        </nav>
        <div class="sidebar-foot"><a href="#" (click)="$event.preventDefault()"><svg lucideCircleHelp [size]="21"></svg><span>Help & support</span></a>
          <div class="sidebar-user"><svg lucideUserRound [size]="22"></svg><div><strong>{{ auth.currentUser() }}</strong><small>Academic Affairs</small></div><button type="button" class="sidebar-logout" aria-label="Sign out" title="Sign out" (click)="logout()"><svg lucideLogOut [size]="17"></svg></button></div>
        </div>
      </aside>
      <div class="nav-scrim" (click)="mobileNavigationOpen.set(false)"></div>
      <section class="application">
        <header class="topbar">
          <button type="button" class="mobile-menu icon-button" aria-label="Open navigation" (click)="mobileNavigationOpen.set(true)"><svg lucideMenu [size]="22"></svg></button>
          <div class="system-context"><span class="context-kicker">Hanoi Medical University</span><span>Ophthalmology · Guideline governance</span></div>
          <div class="topbar-actions">
            <app-language-switcher />
            @if (api.connectionMode() === 'demonstration') { <span class="demo-pill">Demonstration data</span> }
            @else if (api.connectionMode() === 'live') { <span class="live-pill">API connected</span> }
            <button type="button" class="icon-button notification" aria-label="Notifications"><svg lucideBell [size]="20"></svg><span></span></button>
            <span class="topbar-divider"></span><div class="account-menu">
              <button type="button" class="profile-chip" aria-haspopup="menu" [attr.aria-expanded]="accountMenuOpen()" (click)="accountMenuOpen.update(open => !open)"><span class="avatar">{{ userInitials() }}</span><span class="profile-label">{{ auth.currentUser() }}</span><svg lucideChevronDown [size]="16" [class.rotated]="accountMenuOpen()"></svg></button>
              @if (accountMenuOpen()) { <div class="account-dropdown" role="menu"><div class="account-summary"><strong>{{ auth.currentUser() }}</strong><small>Administrator · Academic Affairs</small></div><button type="button" role="menuitem" (click)="logout()"><svg lucideLogOut [size]="17"></svg><span>Log out</span></button></div> }
            </div>
          </div>
        </header>
        <main class="page-stage"><router-outlet /></main>
      </section>
    </div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShellComponent {
  readonly mobileNavigationOpen = signal(false);
  readonly accountMenuOpen = signal(false);
  constructor(readonly api: ApiService, readonly auth: AuthService, private readonly router: Router) {}
  closeNavigation(): void { this.mobileNavigationOpen.set(false); }
  userInitials(): string { return (this.auth.currentUser() || 'Administrator').slice(0, 2).toUpperCase(); }
  logout(): void { this.accountMenuOpen.set(false); this.auth.logout(); void this.router.navigate(['/login']); }
  @HostListener('document:keydown.escape') closeAccountMenu(): void { this.accountMenuOpen.set(false); }
}
