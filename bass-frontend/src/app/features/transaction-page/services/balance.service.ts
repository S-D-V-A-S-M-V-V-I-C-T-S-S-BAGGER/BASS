import { inject, Service } from '@angular/core';
import { pb } from '../../../shared/pocketbase';
import { fromPromise } from 'rxjs/internal/observable/innerFrom';
import { BalancesResponse, UsersResponse } from '../../../shared/pocketbase-types';
import { map, Observable, switchMap } from 'rxjs';
import { NotificationService } from '../../../shared/services/notification.service';

export interface BalanceView {
  balance: number;
  user: UsersResponse;
}

@Service()
export class BalanceService {
  public getAllUserBalances(): Observable<BalanceView[]> {
    return fromPromise(
      pb.collection('balances').getFullList<BalancesResponse<{ user: UsersResponse }>>(50, {
        expand: 'user',
      }),
    ).pipe(
      map((res) =>
        res.map((obj) => {
          return {
            balance: obj.balance,
            user: obj.expand.user,
          };
        }),
      ),
    );
  }

  public recalculateBalance() {
    return fromPromise(pb.send('/actions/updateBalance', { method: 'POST' })).pipe(
      switchMap((_) => this.getAllUserBalances()),
    );
  }
}
