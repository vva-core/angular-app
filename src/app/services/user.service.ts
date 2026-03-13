import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);

  login(email: string, password: string) {
    return this.http.post<LoginResponse>('http://localhost:3000/auth/login', { email, password });
  }

  signup(name: string, email: string, password: string) {
    return this.http.post<LoginResponse>('http://localhost:3000/auth/signup', {
      name,
      email,
      password,
    });
  }

  refreshToken(refreshToken: string) {
    return this.http.post<LoginResponse>('http://localhost:3000/auth/refresh', { refreshToken });
  }
}
