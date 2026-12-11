import { Component, inject } from '@angular/core';
import { LoginForm } from './ui/login-form/login-form';
import { AuthService, Credentials } from './services/auth.service';
import { Router } from '@angular/router';
import { NotificationService } from '../../shared/services/notification.service';

@Component({
  imports: [LoginForm],
  selector: 'app-login-page',
  styleUrl: './login-page.scss',
  templateUrl: './login-page.html',
})
export class LoginPage {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly notification = inject(NotificationService);

  protected loginSubmit(creds: Credentials) {
    this.authService.authenticate(creds).subscribe({
      complete: () => this.router.navigateByUrl('/'),
      error: (err) =>
        this.notification.handleNotification({
          kind: 'error',
          title: 'Could not authenticate user.',
          rawError: err,
        }),
    });
  }
}
