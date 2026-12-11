import { Routes } from '@angular/router';
import { LoginPage } from './features/login-page/login-page';
import { HomePage } from './features/home-page/home-page';

export const routes: Routes = [
  { path: '', component: HomePage },
  {
    path: 'login',
    component: LoginPage,
  },
];
