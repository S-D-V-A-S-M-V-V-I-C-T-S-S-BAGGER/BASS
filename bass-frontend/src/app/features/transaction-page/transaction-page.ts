import { Component } from '@angular/core';
import { PocketBaseGrid } from '../../shared/pocket-base-grid/pocket-base-grid';
import { GridConfig } from '../../shared/pocket-base-grid/grid-model';
import { formatDateOnly } from '../../shared/format.util';
import { UsersRecord } from '../../shared/pocketbase-types';

@Component({
  imports: [PocketBaseGrid],
  selector: 'app-transaction-page',
  styleUrl: './transaction-page.scss',
  templateUrl: './transaction-page.html',
})
export class TransactionPage {
  protected config: GridConfig<'transactions', { user: UsersRecord }> = {
    collection: 'transactions',
    expand: 'user',
    fields: [
      { key: 'created', format: (row) => formatDateOnly(row.created) },
      {
        key: 'user',
        format: (row) => row.expand.user.name,
      },
      { key: 'amountChange' },
      { key: 'amountToBagger' },
    ],
  };
}
