import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../login-page/services/auth.service';
import { stringify } from 'vitest/internal/browser';

@Component({
  imports: [RouterLink],
  selector: 'app-home-page.component',
  styleUrl: './home-page.component.scss',
  templateUrl: './home-page.component.html',
})
export class HomePageComponent {
  protected readonly stringify = stringify;
  private readonly authService = inject(AuthService);
}
