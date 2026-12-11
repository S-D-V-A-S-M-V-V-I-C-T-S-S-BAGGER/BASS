import { Component, inject } from '@angular/core';
import { SidenavService } from './services/sidenav.service';

@Component({
  imports: [],
  selector: 'app-side-nav',
  styleUrl: './side-nav.scss',
  templateUrl: './side-nav.html',
})
export class SideNav {
  private readonly sidenavService = inject(SidenavService);
  private toggleSidenav() {
    this.sidenavService.sidenavClosed.update((value) => !value);
  }
}
