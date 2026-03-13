import { inject, Injectable } from '@angular/core';
import { UserService } from './user.service';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private router = inject(Router);
  userService = inject(UserService);

  login(email: string, password: string): void {
    this.userService.login(email, password).subscribe({
      next: (resp) => {
        this.setTokens(resp.accessToken, resp.refreshToken);
        this.router.navigate(['/home']);
      },
    });
  }

  signup(name: string, email: string, password: string): void {
    this.userService.signup(name, email, password).subscribe({
      next: (resp) => {
        this.setTokens(resp.accessToken, resp.refreshToken);
        this.router.navigate(['/home']);
      },
    });
  }

  sessionRefresh(): void {
    const refreshToken = localStorage.getItem('refresh_token');

    if (refreshToken) {
      this.userService.refreshToken(refreshToken).subscribe({
        next: (resp) => {
          this.setTokens(resp.accessToken, resp.refreshToken);
        },
        error: () => {
          this.logout();
        },
      });
    }
  }

  logout(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('access_token');
  }

  setTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem('access_token', accessToken);
    localStorage.setItem('refresh_token', refreshToken);
  }
}
