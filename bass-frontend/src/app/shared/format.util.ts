export function formatCurrency(amount: number): string {
  return `$${(amount/100).toFixed(2)}`;
}

export function formatRoutePath(path: string): string{
  return path.split(/[/-]/).join(' ');
}
