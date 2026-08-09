import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LucideArrowLeft, LucideCheck, LucideFileText, LucideMail } from '@lucide/angular';
import { LanguageSwitcherComponent } from '../core/language-switcher.component';

@Component({
  selector: 'app-forgot-password', standalone: true,
  imports: [ReactiveFormsModule, RouterLink, LanguageSwitcherComponent, LucideArrowLeft, LucideCheck, LucideFileText, LucideMail],
  template: `
    <main class="auth-page"><app-language-switcher />
      <section class="auth-introduction"><div class="auth-brand"><span class="auth-brand-mark"><svg lucideFileText [size]="34"></svg></span><span>Hanoi Medical University</span></div><div><span class="eyebrow">Account recovery</span><h1>Return to your<br />governance workspace</h1><p>Account recovery is currently demonstrated locally. No email will be sent.</p></div><small>Ophthalmology · Academic Affairs</small></section>
      <section class="auth-form-side">
        <form class="auth-card" (ngSubmit)="submit()" novalidate>
          @if (submitted()) {
            <div class="auth-success-icon"><svg lucideCheck [size]="28"></svg></div><span class="section-kicker">Request received</span><h2>Check your inbox</h2><p class="auth-subtitle">If an account exists for <strong>{{ email.value }}</strong>, password-reset instructions would be sent. For this demonstration, return to sign in and use any credentials.</p><a class="button button-primary button-full auth-submit" routerLink="/login">Return to sign in</a>
          } @else {
            <a class="auth-back" routerLink="/login"><svg lucideArrowLeft [size]="16"></svg> Back to sign in</a><span class="section-kicker">Forgot password</span><h2>Reset your password</h2><p class="auth-subtitle">Enter the email address associated with your account.</p>
            <label class="auth-field"><span>Email address</span><div><svg lucideMail [size]="18"></svg><input type="email" [formControl]="email" autocomplete="email" placeholder="name@university.edu" /></div></label>
            @if (email.touched && email.invalid) { <p class="field-error">Enter a valid email address.</p> }
            <button class="button button-primary button-full auth-submit" type="submit">Send reset instructions</button>
          }
        </form>
      </section>
    </main>`, changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ForgotPasswordComponent {
  readonly submitted = signal(false);
  readonly email = new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] });
  submit(): void { this.email.markAsTouched(); if (this.email.valid) this.submitted.set(true); }
}
