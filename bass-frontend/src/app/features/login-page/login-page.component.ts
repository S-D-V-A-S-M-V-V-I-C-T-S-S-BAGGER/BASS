import { Component, inject } from '@angular/core';
import { LoginFormComponent } from './ui/login-form/login-form.component';
import { AuthService, Credentials } from './services/auth.service';
import { Router } from '@angular/router';
import { NotificationService } from '../../shared/services/notification.service';

@Component({
  imports: [LoginFormComponent],
  selector: 'app-login-page',
  styleUrl: './login-page.component.scss',
  templateUrl: './login-page.component.html',
})
export class LoginPageComponent {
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
