import { Component, inject } from '@angular/core';
import { SidenavService } from './services/sidenav.service';
import { MatIcon } from '@angular/material/icon';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { sideNavRoutes } from '../../app.routes';
import { formatRoutePath } from '../../shared/format.util';

@Component({
  imports: [MatIcon, RouterLink, RouterLinkActive],
  selector: 'app-side-nav',
  styleUrl: './side-nav.scss',
  templateUrl: './side-nav.html',
})
export class SideNav {
  protected readonly sideNavRoutes = sideNavRoutes;
  protected readonly formatRoutePath = formatRoutePath;
  private readonly sidenavService = inject(SidenavService);
  protected readonly closed = this.sidenavService.sidenavClosed.asReadonly();
  private readonly parentRouteOpen: Record<string, boolean> = {};

  protected toggleSidenav() {
    this.sidenavService.sidenavClosed.update((value) => !value);
  }

  protected toggleParentRoute(path: string) {
    this.parentRouteOpen[path] = !this.parentRouteOpen[path];
  }

  protected isParentRouteOpen(path: string) {
    return this.parentRouteOpen[path] ?? false;
  }
}
