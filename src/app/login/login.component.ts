import { Component, inject, signal } from '@angular/core';
import { email, form, FormField, minLength, required, submit } from '@angular/forms/signals';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

interface LoginModel {
  email: string;
  password: string;
}

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  imports: [FormField],
})
export class LoginComponent {
  private router = inject(Router);
  private authService = inject(AuthService);

  loginModel = signal<LoginModel>({
    email: '',
    password: '',
  });

  loginForm = form(this.loginModel, (schemaPath) => {
    required(schemaPath.email, { message: 'Email is required' });
    email(schemaPath.email, { message: 'Email is not valid' });
    required(schemaPath.password, { message: 'Password is required' });
    minLength(schemaPath.password, 8, { message: 'Password must be at least 6 characters' });
  });

  toSignup() {
    this.router.navigate(['/signup']);
  }

  onSubmit($event: Event) {
    $event.preventDefault();
    submit(this.loginForm, async () => {
      const credentials = this.loginModel();

      this.authService.login(credentials.email, credentials.password);
    });
  }
}
