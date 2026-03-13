import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable()
export class HomeService {
  http = inject(HttpClient);

  getWelcomeMessage() {
    return this.http.get('http://localhost:3000/api').subscribe({
      next: (res) => console.log('Welcome message:', res),
      error: (err) => console.error('Error fetching welcome message:', err),
    });
  }
}
