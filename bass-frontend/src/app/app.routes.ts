import { Routes } from '@angular/router';
import { LoginPage } from './features/login-page/login-page';
import { HomePage } from './features/home-page/home-page';
import { MutationPage } from './features/mutation-page/mutation-page';
import { MutationImportPage } from './features/mutation-page/subpages/mutation-import-page/mutation-import-page';

export const routes: Routes = [
  { path: '', component: HomePage },
  {
    path: 'login',
    component: LoginPage,
  },
  {
    path: 'mutations',
    component: MutationPage,
  },
  {
    path: 'mutation-import',
    component: MutationImportPage,
  },
];
