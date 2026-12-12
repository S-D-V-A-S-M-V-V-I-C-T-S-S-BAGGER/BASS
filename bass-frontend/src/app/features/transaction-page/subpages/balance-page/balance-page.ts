import { Component, inject, OnInit, signal } from '@angular/core';
import { BalanceService } from '../../services/balance.service';
import { NotificationService } from '../../../../shared/services/notification.service';
import { BalancesRecord, BalancesResponse } from '../../../../shared/pocketbase-types';
import { CurrencyPipe } from '@angular/common';
import { MatProgressBar } from '@angular/material/progress-bar';

@Component({
  imports: [MatProgressBar, CurrencyPipe],
  selector: 'app-balance-page',
  styleUrl: './balance-page.scss',
  templateUrl: './balance-page.html',
})
export class BalancePage implements OnInit {
  private readonly balanceService = inject(BalanceService);
  private readonly balances = signal<BalancesRecord[]>([]);
  private readonly notification = inject(NotificationService);
  private readonly loading = signal(true);

  ngOnInit(): void {
    this.balanceService.getAllUserBalances().subscribe({
      next: (value) => {
        this.balances.set(value);
        console.log(value);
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
}
