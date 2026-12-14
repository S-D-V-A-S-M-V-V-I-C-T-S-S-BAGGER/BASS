import { Service } from '@angular/core';
import { pb } from '../../pocketbase';
import { fromPromise } from 'rxjs/internal/observable/innerFrom';
import { AnyRecord, GridConfig } from '../grid-model';
import { BaseSystemFields, CollectionRecords } from '../../pocketbase-types';

@Service()
export class GridLoaderService {
  public loadData<T extends AnyRecord, E>(config: GridConfig<T, E>, page?: number) {
    return fromPromise(
      pb.collection<CollectionRecords[T] & BaseSystemFields<E>>(config.collection).getList(page, 30, {
        expand: config.expand
      }),
    );
  }
}
