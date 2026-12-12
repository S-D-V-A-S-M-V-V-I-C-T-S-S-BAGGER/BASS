import { Service } from '@angular/core';
import { pb } from '../../../shared/pocketbase';
import { fromPromise } from 'rxjs/internal/observable/innerFrom';

@Service()
export class BalanceService {
  public getAllUserBalances() {
    return fromPromise(pb.collection('balances').getFullList(50));
  }
}
