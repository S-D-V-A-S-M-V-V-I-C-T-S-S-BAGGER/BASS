import { Component, input } from '@angular/core';
import { Create, MutationsRecord } from '../../../../shared/pocketbase-types';
import { formatCurrency, formatDateOnly } from '../../../../shared/format.util';
import { formatDate } from '@angular/common';

@Component({
  imports: [],
  selector: 'app-mutation-row-item',
  styleUrl: './mutation-row-item.scss',
  templateUrl: './mutation-row-item.html',
})
export class MutationRowItem {
  public readonly mutation = input.required<Create<'mutations'> | MutationsRecord>();
  protected readonly formatCurrency = formatCurrency;
  protected readonly formatDate = formatDate;
  protected readonly formatDateOnly = formatDateOnly;
}
