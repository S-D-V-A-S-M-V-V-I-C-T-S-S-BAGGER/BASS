import { Component, inject } from '@angular/core';
import { SidenavService } from './services/sidenav.service';
import { MatIcon } from '@angular/material/icon';
import { sideNavRoutes } from '../../app.routes';
import { formatRoutePath } from '../../shared/format.util';
import { Router } from '@angular/router';

@Component({
  imports: [MatIcon],
  selector: 'app-side-nav',
  styleUrl: './side-nav.scss',
  templateUrl: './side-nav.html',
})
export class SideNav {
  protected readonly sideNavRoutes = sideNavRoutes;
  protected readonly formatRoutePath = formatRoutePath;
  private readonly sidenavService = inject(SidenavService);
  private readonly router = inject(Router);
  private readonly parentRouteOpen: Record<string, boolean> = {};

  private toggleSidenav() {
    this.sidenavService.sidenavClosed.update((value) => !value);
  }

  private toggleParentRoute(path: string) {
    this.parentRouteOpen[path] = !this.parentRouteOpen[path];
  }
  private isParentRouteOpen(path: string) {
    return this.parentRouteOpen[path] ?? false;
  }
}
