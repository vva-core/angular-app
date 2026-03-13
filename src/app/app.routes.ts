import { Routes } from '@angular/router';
import { App } from './app';
import { authGuard } from './guards/auth/auth-guard';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { HomeComponent } from './home/home.component';
import { DashboardComponent } from './home/dashboard/dashboard.component';
import { ProfileComponent } from './home/profile/profile.component';
import { SettingsComponent } from './home/settings/settings.component';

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
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent, title: 'Dashboard' },
      { path: 'profile', component: ProfileComponent, title: 'Profile' },
      { path: 'settings', component: SettingsComponent, title: 'Settings' },
    ],
  },
  {
    path: '**',
    redirectTo: '/home',
  },
];
