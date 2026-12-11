import { Service } from '@angular/core';
import { pb } from '../../../shared/pocketbase';
import { fromPromise } from 'rxjs/internal/observable/innerFrom';
import { Create } from '../../../shared/pocketbase-types';
import { parse } from 'papaparse';

interface ParseMutation {
  date: string;
  amount: number;
  name: string;
  description: string;
}

@Service()
export class MutationService {
  public getMutations(page: number) {
    return fromPromise(pb.collection('mutations').getList(page, 30));
  }

  public createMutation(mutation: Create<'mutations'>) {
    return fromPromise(
      pb.collection('mutations').create(mutation, {
        requestKey: null,
      }),
    );
  }

  public parseNewMutations(text: string): Create<'mutations'>[] {
    const stream = parse<ParseMutation>(text, {
      header: true,
      delimiter: ';',
      dynamicTyping: true,
      skipEmptyLines: true,
      transformHeader: (header) => header.toLowerCase().trim(),
    });
    return stream.data.map((value) => ({
      amount: Math.round(value.amount * 100),
      counterPartyName: value.name,
      date: value.date,
      description: value.description,
    }));
  }
}
