import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideNav } from './features/side-nav/side-nav';
import { SidenavService } from './features/side-nav/services/sidenav.service';

@Component({
  imports: [RouterOutlet, SideNav],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  private readonly sidenavService = inject(SidenavService);
}
