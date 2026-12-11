import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../login-page/services/auth.service';
import { stringify } from 'vitest/internal/browser';

@Component({
  imports: [RouterLink],
  selector: 'app-home-page.component',
  styleUrl: './home-page.scss',
  templateUrl: './home-page.html',
})
export class HomePage {
  protected readonly stringify = stringify;
  private readonly authService = inject(AuthService);
}
