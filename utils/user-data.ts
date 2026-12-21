import type { CartItem } from '~/types/cart'
import { isCartItem, MAX_ITEM_QUANTITY } from './cart'

/** Firestore kuralındaki sınırla aynıdır; bkz. firestore.rules */
export const MAX_CART_LINES = 50
export const MAX_FAVORITES = 200

/**
 * Misafir sepetini hesaptaki sepetle birleştirir. Aynı satır (ürün, renk, beden)
 * iki tarafta da varsa adetler toplanır, üst sınır aşılmaz.
 */
export function mergeCartItems(guest: CartItem[], saved: CartItem[]): CartItem[] {
  const merged = saved.map((item) => ({ ...item }))
  for (const item of guest) {
    const existing = merged.find((line) => line.id === item.id)
    if (existing) existing.quantity = Math.min(existing.quantity + item.quantity, MAX_ITEM_QUANTITY)
    else merged.push({ ...item })
  }
  return merged.slice(0, MAX_CART_LINES)
}

/** Favorileri sırayı koruyarak birleştirir; tekrar eden slug bir kez kalır. */
export function mergeFavorites(guest: string[], saved: string[]): string[] {
  return [...new Set([...saved, ...guest])].slice(0, MAX_FAVORITES)
}

/** Firestore'dan gelen belge denetlenmeden kullanılmaz. */
export function readCartItems(data: unknown): CartItem[] {
  if (typeof data !== 'object' || data === null || !('items' in data)) return []
  return Array.isArray(data.items) ? data.items.filter(isCartItem) : []
}

export function readFavoriteSlugs(data: unknown): string[] {
  if (typeof data !== 'object' || data === null || !('slugs' in data)) return []
  return Array.isArray(data.slugs)
    ? data.slugs.filter((slug): slug is string => typeof slug === 'string')
    : []
}

/** Vue proxy'lerini ve undefined alanları atar; Firestore düz nesne ister. */
export function toPlain<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}
