import { CollectionRecords } from '../pocketbase-types';

export type AnyRecord = keyof CollectionRecords;
export interface GridConfig<T extends AnyRecord> {
  collection: T;
  fields: GridConfigField<T>[];
}

export interface GridConfigField<T extends AnyRecord> {
  key: keyof CollectionRecords[T];
  format?: (row: CollectionRecords[T]) => string;
}
