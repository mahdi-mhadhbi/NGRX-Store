import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private emailKey = 'mock_email';
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasEmail());

  isAuthenticated$: Observable<boolean> = this.isAuthenticatedSubject.asObservable();

  constructor() {}

  private hasEmail(): boolean {
    return !!localStorage.getItem(this.emailKey);
  }

  getEmail(): string | null {
    return localStorage.getItem(this.emailKey);
  }

  login(email: string): void {
    localStorage.setItem(this.emailKey, email);
    this.isAuthenticatedSubject.next(true);
  }

  logout(): void {
    localStorage.removeItem(this.emailKey);
    this.isAuthenticatedSubject.next(false);
  }
}
