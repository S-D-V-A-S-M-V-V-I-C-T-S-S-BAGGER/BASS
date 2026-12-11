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
  children: SideNavRoute[];
}

export const sideNavRoutes: SideNavRoute[] = createSideNavRoutes();

function createSideNavRoutes(): SideNavRoute[] {
  const root: SideNavRoute[] = [];

  for (const { path } of routes) {
    if (!path) continue;

    let level = root;
    for (const segment of path.split('/')) {
      let node = level.find((r) => r.path === segment);
      if (!node) {
        node = { path: segment, children: [] };
        level.push(node);
      }
      level = node.children;
    }
  }

  return root;
}
