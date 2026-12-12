import { Component, inject, OnInit, signal } from '@angular/core';
import { BalanceService } from '../../services/balance.service';
import { NotificationService } from '../../../../shared/services/notification.service';
import { BalancesResponse } from '../../../../shared/pocketbase-types';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatProgressBar } from '@angular/material/progress-bar';

@Component({
  imports: [MatProgressSpinner, MatProgressBar],
  selector: 'app-balance-page',
  styleUrl: './balance-page.scss',
  templateUrl: './balance-page.html',
})
export class BalancePage implements OnInit {
  private readonly balanceService = inject(BalanceService);
  private readonly balances = signal<BalancesResponse[]>([]);
  private readonly loading = signal(true);
  private readonly notification = inject(NotificationService);
  ngOnInit(): void {
    this.balanceService.getAllUserBalances().subscribe({
      next: (value) => {
        this.balances.set(value);
        // this.loading.set(false);
      },
      error: (err) =>
        this.notification.handleNotification({
          kind: 'error',
          rawError: err,
          title: 'Could not retrieve the user balances.',
        }),
    });
  }
}
