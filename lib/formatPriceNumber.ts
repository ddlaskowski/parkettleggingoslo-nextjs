const priceNumber = new Intl.NumberFormat("nb-NO");

export function formatPriceNumber(value: number): string {
  return priceNumber.format(value);
}
