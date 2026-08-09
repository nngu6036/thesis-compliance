import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { LucideEye, LucideEyeOff, LucideFileText, LucideLockKeyhole, LucideUserRound } from '@lucide/angular';
import { AuthService } from '../core/auth.service';
import { LanguageSwitcherComponent } from '../core/language-switcher.component';

@Component({
  selector: 'app-login', standalone: true,
  imports: [ReactiveFormsModule, RouterLink, LanguageSwitcherComponent, LucideEye, LucideEyeOff, LucideFileText, LucideLockKeyhole, LucideUserRound],
  template: `
    <main class="auth-page"><app-language-switcher />
      <section class="auth-introduction">
        <div class="auth-brand"><span class="auth-brand-mark"><svg lucideFileText [size]="34"></svg></span><span>Hanoi Medical University</span></div>
        <div><span class="eyebrow">Guideline governance</span><h1>Thesis Formatting<br />Administration</h1><p>A secure workspace for managing, reviewing, and publishing authoritative thesis-formatting guidelines.</p></div>
        <small>Ophthalmology · Academic Affairs</small>
      </section>
      <section class="auth-form-side">
        <form class="auth-card" [formGroup]="form" (ngSubmit)="submit()" novalidate>
          <span class="section-kicker">Welcome back</span><h2>Sign in to your account</h2><p class="auth-subtitle">Use any username and password to access the demonstration.</p>
          @if (error()) { <div class="auth-alert" role="alert">Enter both a username and password.</div> }
          <label class="auth-field"><span>Username</span><div><svg lucideUserRound [size]="18"></svg><input type="text" formControlName="username" autocomplete="username" placeholder="Enter your username" autofocus /></div></label>
          <label class="auth-field"><span>Password</span><div><svg lucideLockKeyhole [size]="18"></svg><input [type]="showPassword() ? 'text' : 'password'" formControlName="password" autocomplete="current-password" placeholder="Enter your password" /><button type="button" class="password-toggle" (click)="showPassword.update(value => !value)" [attr.aria-label]="showPassword() ? 'Hide password' : 'Show password'">@if (showPassword()) { <svg lucideEyeOff [size]="18"></svg> } @else { <svg lucideEye [size]="18"></svg> }</button></div></label>
          <div class="auth-options"><label><input type="checkbox" formControlName="remember" /> Remember me</label><a routerLink="/forgot-password">Forgot password?</a></div>
          <button class="button button-primary button-full auth-submit" type="submit">Sign in</button>
          <p class="auth-help">Need access? Contact your Academic Affairs administrator.</p>
        </form>
      </section>
    </main>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  readonly showPassword = signal(false);
  readonly error = signal(false);
  readonly form = new FormGroup({
    username: new FormControl('', { nonNullable: true, validators: Validators.required }),
    password: new FormControl('', { nonNullable: true, validators: Validators.required }),
    remember: new FormControl(true, { nonNullable: true }),
  });

  constructor(private readonly auth: AuthService, private readonly router: Router, private readonly route: ActivatedRoute) {}

  submit(): void {
    if (!this.auth.login(this.form.controls.username.value, this.form.controls.password.value)) {
      this.form.markAllAsTouched(); this.error.set(true); return;
    }
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/guidelines';
    void this.router.navigateByUrl(returnUrl.startsWith('/') ? returnUrl : '/guidelines');
  }
}
