import { Component, effect, inject, input, signal } from '@angular/core';
import { AnyRecord, GridConfig } from './grid-model';
import { GridLoaderService } from './services/grid-loader.service';
import { BaseSystemFields, CollectionRecords } from '../pocketbase-types';
import { NotificationService } from '../services/notification.service';

@Component({
  imports: [],
  selector: 'app-pocket-base-grid',
  styleUrl: './pocket-base-grid.scss',
  templateUrl: './pocket-base-grid.html',
})
export class PocketBaseGrid<T extends AnyRecord, E = unknown> {
  public readonly config = input.required<GridConfig<T, E>>();
  private readonly notification = inject(NotificationService);
  private readonly gridLoader = inject(GridLoaderService);
  private readonly data = signal<(CollectionRecords[T] & BaseSystemFields<E>)[]>([]);
  private readonly currentPage = signal(0);
  private readonly _ = effect(() => {
    this.gridLoader.loadData<T, E>(this.config(), this.currentPage()).subscribe({
      next: (newData) => this.data.set(newData.items),
      error: (err) =>
        this.notification.handleNotification({
          kind: 'error',
          rawError: err,
          title: 'Could not load grid.',
        }),
    });
  });
}
