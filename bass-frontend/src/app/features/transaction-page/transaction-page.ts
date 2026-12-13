import { Component } from '@angular/core';
import { PocketBaseGrid } from '../../shared/pocket-base-grid/pocket-base-grid';
import { GridConfig } from '../../shared/pocket-base-grid/grid-model';
import { formatDateOnly } from '../../shared/format.util';

@Component({
  imports: [PocketBaseGrid],
  selector: 'app-transaction-page',
  styleUrl: './transaction-page.scss',
  templateUrl: './transaction-page.html',
})
export class TransactionPage {
  protected config: GridConfig<'transactions'> = {
    collection: 'transactions',
    fields: [
      { key: 'created', format: (row) => formatDateOnly(row.created) },
      { key: 'user' },
      { key: 'amountChange' },
      { key: 'amountToBagger' },
    ],
  };
}
