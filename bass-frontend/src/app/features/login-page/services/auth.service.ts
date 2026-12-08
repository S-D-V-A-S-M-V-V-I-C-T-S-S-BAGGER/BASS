import { computed, inject, Service, signal } from '@angular/core';
import { fromPromise } from 'rxjs/internal/observable/innerFrom';
import { pb } from '../../../shared/pocketbase';
import { NotificationService } from '../../../shared/services/notification.service';
import { UsersResponse } from '../../../shared/pocketbase-types';

export interface Credentials {
  email: string;
  password: string;
}

@Service()
export class AuthService {
  public readonly user = signal(pb.authStore.record as UsersResponse | null);
  public readonly authenticated = computed(() => this.user() !== null);
  private readonly notification = inject(NotificationService);
  constructor() {
    this.performAuthRefreshCheck();
    pb.authStore.onChange(() => {
      this.user.set(pb.authStore.record as UsersResponse | null);
    });
  }

  public authenticate(credentials: Credentials) {
    return fromPromise(
      pb.collection('users').authWithPassword(credentials.email, credentials.password),
    );
  }

  public logout() {
    pb.authStore.clear();
  }

  private performAuthRefreshCheck() {
    if (!this.authenticated()) return;
    fromPromise(pb.collection('users').authRefresh()).subscribe({
      error: (err) =>
        this.notification.handleNotification({
          kind: 'error',
          title: 'Auth token is expired.',
          rawError: err,
        }),
    });
  }
}
