import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../login-page/services/auth.service';
import { sideNavRoutes } from '../../app.routes';

@Component({
  imports: [RouterLink],
  selector: 'app-home-page.component',
  styleUrl: './home-page.scss',
  templateUrl: './home-page.html',
})
export class HomePage implements OnInit {
  private readonly authService = inject(AuthService);

  ngOnInit(): void {
    console.log(sideNavRoutes);
  }
}
