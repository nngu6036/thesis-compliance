import { Injectable, signal } from '@angular/core';

const SESSION_KEY = 'thesis-guideline-user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly currentUserState = signal<string | null>(localStorage.getItem(SESSION_KEY));
  readonly currentUser = this.currentUserState.asReadonly();
  readonly isAuthenticated = () => this.currentUserState() !== null;

  login(username: string, password: string): boolean {
    const normalizedUsername = username.trim();
    if (!normalizedUsername || !password) return false;

    localStorage.setItem(SESSION_KEY, normalizedUsername);
    this.currentUserState.set(normalizedUsername);
    return true;
  }

  logout(): void {
    localStorage.removeItem(SESSION_KEY);
    this.currentUserState.set(null);
  }
}
