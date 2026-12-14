import { BaseSystemFields, CollectionRecords } from '../pocketbase-types';

export type AnyRecord = keyof CollectionRecords;
export interface GridConfig<T extends AnyRecord, E = unknown> {
  collection: T;
  expand?: string;
  fields: GridConfigField<T, E>[];
}

interface GridConfigField<T extends AnyRecord, E> {
  key: keyof CollectionRecords[T];
  format?: (row: CollectionRecords[T] & BaseSystemFields<E>) => string;
}
