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
    path: 'mutations/import',
    component: MutationImportPage,
  },
];

export interface SideNavRoute {
  path: string;
  icon?: string;
  children: { path: string; title?: string }[];
}

export const sideNavRoutes: SideNavRoute[] = createSideNavRoutes();

function createSideNavRoutes(): SideNavRoute[] {
  const root: SideNavRoute[] = [];

  for (const { path } of routes) {
    if (!path) continue;
    const segments = path.split('/');
    const level = root.find((level) => level.path === segments[0]);
    if (!level) {
      root.push({ path: segments[0], icon: pathToIcon(path), children: [{ path }] });
    } else {
      level.children.push({ path });
    }
  }
  console.log(root);
  return root;
}

function pathToIcon(path: string): string | undefined {
  switch (path) {
    case 'login':
      return 'login';
    case 'mutations':
      return 'receipt_long';
    default:
      return undefined;
  }
}
