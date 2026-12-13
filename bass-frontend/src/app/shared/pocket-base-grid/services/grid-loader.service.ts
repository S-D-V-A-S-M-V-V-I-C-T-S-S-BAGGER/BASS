import { Service } from '@angular/core';
import { pb } from '../../pocketbase';
import { fromPromise } from 'rxjs/internal/observable/innerFrom';
import { AnyRecord } from '../grid-model';
import { CollectionRecords } from '../../pocketbase-types';

@Service()
export class GridLoaderService {
  public loadData<T extends AnyRecord>(collection: T, page?: number) {
    return fromPromise(pb.collection<CollectionRecords[T]>(collection).getList(page));
  }
}
