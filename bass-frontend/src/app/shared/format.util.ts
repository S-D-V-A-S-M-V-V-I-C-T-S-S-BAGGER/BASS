import { IsoAutoDateString, IsoDateString } from './pocketbase-types';

export function formatCurrency(amount: number): string {
  return `$${(amount / 100).toFixed(2)}`;
}

export function formatRoutePath(path: string): string {
  return path.split(/[/-]/).join(' ');
}

export function formatDateOnly(dateString: IsoAutoDateString | IsoDateString): string {
  const date = new Date(dateString);
  return `${date.getDate()}-${date.getMonth()}-${date.getFullYear()}`;
}
