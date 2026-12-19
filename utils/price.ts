/** 2499 → "2.499 TL" */
export function formatPrice(amount: number): string {
  return `${amount.toLocaleString('tr-TR')} TL`
}

export function discountRate(price: number, salePrice: number): number {
  return Math.round((1 - salePrice / price) * 100)
}
