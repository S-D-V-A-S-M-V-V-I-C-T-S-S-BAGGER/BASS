import { Component, inject, OnInit, signal } from '@angular/core';
import { BalanceService, BalanceView } from '../../services/balance.service';
import { NotificationService } from '../../../../shared/services/notification.service';
import { MatProgressBar } from '@angular/material/progress-bar';
import { formatCurrency } from '../../../../shared/format.util';

@Component({
  imports: [MatProgressBar],
  selector: 'app-balance-page',
  styleUrl: './balance-page.scss',
  templateUrl: './balance-page.html',
})
export class BalancePage implements OnInit {
  protected readonly formatCurrency = formatCurrency;
  private readonly balanceService = inject(BalanceService);
  private readonly balances = signal<BalanceView[]>([]);
  private readonly notification = inject(NotificationService);
  private readonly loading = signal(true);

  ngOnInit(): void {
    this.balanceService.getAllUserBalances().subscribe({
      next: (value) => {
        this.balances.set(value);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.notification.handleNotification({
          kind: 'error',
          rawError: err,
          title: 'Could not retrieve the user balances.',
        });
      },
    });
  }

  private recalculate() {
    this.loading.set(true);
    this.balanceService.recalculateBalance().subscribe({
      next: (value) => {
        this.loading.set(false);
        this.balances.set(value);
      },
      complete: () =>
        this.notification.handleNotification({ kind: 'info', title: 'Balance update successful.' }),
      error: (err) =>
        this.notification.handleNotification({
          kind: 'error',
          title: 'Balance update failed.',
          rawError: err,
        }),
    });
  }
}
