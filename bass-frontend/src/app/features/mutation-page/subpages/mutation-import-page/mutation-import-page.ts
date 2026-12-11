import { Component, inject, signal } from '@angular/core';
import { Create } from '../../../../shared/pocketbase-types';
import { MutationService } from '../../services/mutation.service';
import { FormsModule } from '@angular/forms';
import { MutationRowItem } from '../../ui/mutation-row-item/mutation-row-item';

@Component({
  imports: [FormsModule, MutationRowItem],
  selector: 'app-mutation-import-page',
  styleUrl: './mutation-import-page.scss',
  templateUrl: './mutation-import-page.html',
})
export class MutationImportPage {
  private readonly mutationService = inject(MutationService);
  private readonly creationObjects = signal<Create<'mutations'>[]>([]);
  private readonly rawInput = signal('');

  private parseRawInput() {
    const parsed = this.mutationService.parseNewMutations(this.rawInput());
    this.creationObjects.set(parsed);
    console.log(parsed);
  }
}
