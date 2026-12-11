import { Component, computed, inject, signal } from '@angular/core';
import { Create } from '../../../../shared/pocketbase-types';
import { MutationService } from '../../services/mutation.service';
import { FormsModule } from '@angular/forms';
import { MutationRowItem } from '../../ui/mutation-row-item/mutation-row-item';
import { MatIcon } from '@angular/material/icon';
import { catchError, EMPTY, map, mergeMap, of } from 'rxjs';
import { NotificationService } from '../../../../shared/services/notification.service';

enum UploadState {
  DONE,
  ERROR,
  IN_PROGRESS,
  WAITING,
}

@Component({
  imports: [FormsModule, MutationRowItem, MatIcon],
  selector: 'app-mutation-import-page',
  styleUrl: './mutation-import-page.scss',
  templateUrl: './mutation-import-page.html',
})
export class MutationImportPage {
  private readonly mutationService = inject(MutationService);
  private readonly creationObjects = signal<Create<'mutations'>[]>([]);
  private readonly uploadStates = signal<UploadState[]>([]);
  private readonly notification = inject(NotificationService);
  private readonly showStates = computed(() =>
    this.uploadStates().some((value) => value !== UploadState.WAITING),
  );
  private readonly rawInput = signal('');
  private readonly loading = signal(false);

  protected createMutations() {
    this.loading.set(true);
    of(...this.creationObjects())
      .pipe(
        mergeMap((create, index) => {
          this.setUploadState(index, UploadState.IN_PROGRESS);
          return this.mutationService.createMutation(create).pipe(
            catchError((err) => {
              this.setUploadState(index, UploadState.ERROR);
              this.notification.handleNotification({
                kind: 'error',
                rawError: err,
                title: 'Could not upload a mutation.',
              });
              return EMPTY;
            }),
            map((_) => {
              this.setUploadState(index, UploadState.DONE);
            }),
          );
        }, 5),
      )
      .subscribe({
        error: (err) => {
          this.notification.handleNotification({
            kind: 'error',
            rawError: err,
            title: 'Problem encountered when importing mutation.',
          });
          this.loading.set(false);
        },
        complete: () => this.loading.set(false),
      });
  }

  private async uploadFile($event: Event) {
    this.loading.set(true);
    const element = $event.target as HTMLInputElement;
    const file = element.files?.[0];
    if (!file) {
      this.loading.set(false);
      return;
    }
    this.rawInput.set(await file.text());
    this.parseRawInput();
    this.loading.set(false);
  }

  private setUploadState(index: number, state: UploadState) {
    this.uploadStates.update((states) => {
      return states.map((state1, index1) => (index === index1 ? state : state1));
    });
  }

  private getUploadStateIcon(state: UploadState): string {
    switch (state) {
      case UploadState.DONE:
        return 'done';
      case UploadState.ERROR:
        return 'error';
      case UploadState.IN_PROGRESS:
        return 'sync';
      case UploadState.WAITING:
        return 'forward';
    }
  }

  private parseRawInput() {
    this.loading.set(true);
    const parsed = this.mutationService.parseNewMutations(this.rawInput());
    this.creationObjects.set(parsed);
    this.uploadStates.set(parsed.map((_) => UploadState.WAITING));
    this.loading.set(false);
  }
}
