import { Routes } from '@angular/router';
import { App } from './app';
import { authGuard } from './guards/auth/auth-guard';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
  // Public routes
  {
    path: 'login',
    component: LoginComponent,
    title: 'Login',
  },
  {
    path: 'signup',
    component: SignupComponent,
    title: 'Sign Up',
  },

  // Protected routes
  {
    path: 'home',
    component: HomeComponent,
    title: 'Home page',
    canActivate: [authGuard],
  },
  {
    path: '**',
    redirectTo: '/home',
  },
];
