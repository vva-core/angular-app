import { Component, inject, signal } from '@angular/core';
import { email, form, FormField, minLength, required, submit } from '@angular/forms/signals';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

interface SignupModel {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css'],
  imports: [FormField],
})
export class SignupComponent {
  private router = inject(Router);
  private authService = inject(AuthService);

  signupModel = signal<SignupModel>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  signupForm = form(this.signupModel, (schemaPath) => {
    required(schemaPath.name, { message: 'Name is required' });
    required(schemaPath.email, { message: 'Email is required' });
    email(schemaPath.email, { message: 'Email is not valid' });
    required(schemaPath.password, { message: 'Password is required' });
    minLength(schemaPath.password, 8, { message: 'Password must be at least 8 characters' });
    required(schemaPath.confirmPassword, { message: 'Please confirm your password' });
  });

  toLogin() {
    this.router.navigate(['/login']);
  }

  onSubmit($event: Event) {
    $event.preventDefault();
    submit(this.signupForm, async () => {
      const { name, email, password } = this.signupModel();
      this.authService.signup(name, email, password);
    });
  }
}
