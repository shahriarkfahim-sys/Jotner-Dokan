// Single place for currency. Bangladesh uses Taka (৳).
// NOTE: the stored price numbers are placeholders until the BDT price list is confirmed.
export const CURRENCY = '৳';

export function formatPrice(amount: number): string {
  return `${CURRENCY}${Number(amount).toLocaleString('en-US')}`;
}
