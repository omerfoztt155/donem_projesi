import type { CartItem } from '~/types/cart'

/** Bir satırda bulunabilecek en fazla adet */
export const MAX_ITEM_QUANTITY = 10

/** Bu tutardan (TL) itibaren kargo ücretsiz */
export const FREE_SHIPPING_LIMIT = 1500
export const SHIPPING_FEE = 89

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

/** localStorage kullanıcı tarafından değiştirilebilir; okunan veri kullanılmadan denetlenir. */
export function isCartItem(value: unknown): value is CartItem {
  if (!isRecord(value) || !isRecord(value.image) || !isRecord(value.color)) return false

  const texts = [
    value.id,
    value.productSlug,
    value.name,
    value.size,
    value.image.src,
    value.image.alt,
    value.color.slug,
    value.color.name,
    value.color.hex,
  ]
  return (
    texts.every((text) => typeof text === 'string') &&
    typeof value.price === 'number' &&
    (value.salePrice === null || typeof value.salePrice === 'number') &&
    Number.isInteger(value.quantity) &&
    Number(value.quantity) >= 1 &&
    Number(value.quantity) <= MAX_ITEM_QUANTITY
  )
}
