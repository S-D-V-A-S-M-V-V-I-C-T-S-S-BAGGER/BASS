import { Component, input } from '@angular/core';
import { Create, MutationsRecord } from '../../../../shared/pocketbase-types';

@Component({
  imports: [],
  selector: 'app-mutation-row-item',
  styleUrl: './mutation-row-item.scss',
  templateUrl: './mutation-row-item.html',
})
export class MutationRowItem {
  public readonly mutation = input.required<Create<'mutations'> | MutationsRecord>();
}
