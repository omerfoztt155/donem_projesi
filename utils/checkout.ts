import type { CartItem } from '~/types/cart'
import type { Address, Order, OrderTotals, ShippingMethod, ShippingOption } from '~/types/order'
import { FREE_SHIPPING_LIMIT, isCartItem, SHIPPING_FEE } from './cart'

/** Hızlı kargo, sepet tutarından bağımsız ücretlidir. */
export const EXPRESS_SHIPPING_FEE = 149

/** Kargo seçenekleri; standart kargonun ücreti sepetteki kuralla aynıdır. */
export function shippingOptions(itemsTotal: number): ShippingOption[] {
  return [
    {
      method: 'standard',
      label: 'Standart kargo',
      description: '2-4 iş gününde teslim',
      fee: itemsTotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_FEE,
    },
    {
      method: 'express',
      label: 'Hızlı kargo',
      description: 'Ertesi iş günü teslim',
      fee: EXPRESS_SHIPPING_FEE,
    },
  ]
}

export function orderTotals(items: CartItem[], method: ShippingMethod): OrderTotals {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const itemsTotal = items.reduce(
    (sum, item) => sum + (item.salePrice ?? item.price) * item.quantity,
    0,
  )
  const shipping =
    items.length === 0
      ? 0
      : (shippingOptions(itemsTotal).find((option) => option.method === method)?.fee ?? 0)
  return { subtotal, discount: subtotal - itemsTotal, shipping, total: itemsTotal + shipping }
}

const ADDRESS_KEYS = [
  'title',
  'fullName',
  'phone',
  'city',
  'district',
  'line',
  'postalCode',
] as const

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

export function isAddress(value: unknown): value is Address {
  return isRecord(value) && ADDRESS_KEYS.every((key) => typeof value[key] === 'string')
}

/** Firestore Timestamp'i Date'e çevirir; yazma henüz sunucuya ulaşmadıysa null döner. */
export function toDate(value: unknown): Date | null {
  if (isRecord(value) && typeof value.toDate === 'function') {
    const date: unknown = value.toDate()
    return date instanceof Date ? date : null
  }
  return null
}

/** Firestore'dan gelen sipariş belgesi denetlenmeden kullanılmaz. */
export function readOrder(id: string, data: unknown): Order | null {
  if (!isRecord(data) || !isRecord(data.totals) || !isRecord(data.shipping)) return null
  const { totals, shipping } = data
  const numbers = [totals.subtotal, totals.discount, totals.shipping, totals.total, shipping.fee]
  if (
    typeof data.userId !== 'string' ||
    !Array.isArray(data.items) ||
    !isAddress(data.address) ||
    !numbers.every((value) => typeof value === 'number') ||
    (shipping.method !== 'standard' && shipping.method !== 'express') ||
    typeof shipping.label !== 'string'
  )
    return null

  return {
    id,
    userId: data.userId,
    items: data.items.filter(isCartItem),
    address: data.address,
    shipping: { method: shipping.method, label: shipping.label, fee: Number(shipping.fee) },
    payment: { method: 'card' },
    totals: {
      subtotal: Number(totals.subtotal),
      discount: Number(totals.discount),
      shipping: Number(totals.shipping),
      total: Number(totals.total),
    },
    status: 'received',
    createdAt: toDate(data.createdAt),
  }
}

/** Siparişin kısa numarası: belge kimliğinin ilk 8 karakteri, büyük harfle */
export function orderNumber(id: string): string {
  return id.slice(0, 8).toUpperCase()
}
