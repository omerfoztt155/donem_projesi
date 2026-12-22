import type { Review } from '~/types/review'
import { toDate } from './checkout'

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

/** Yorum belgesinin kimliği: aynı kullanıcı aynı ürüne ikinci yorum yazamaz. */
export function reviewId(productSlug: string, uid: string): string {
  return `${productSlug}_${uid}`
}

export function readReview(id: string, data: unknown): Review | null {
  if (!isRecord(data)) return null
  const { productSlug, productName, userId, displayName, rating, text } = data
  if (
    typeof productSlug !== 'string' ||
    typeof productName !== 'string' ||
    typeof userId !== 'string' ||
    typeof displayName !== 'string' ||
    typeof text !== 'string' ||
    typeof rating !== 'number' ||
    !Number.isInteger(rating) ||
    rating < 1 ||
    rating > 5
  )
    return null
  return {
    id,
    productSlug,
    productName,
    userId,
    displayName,
    rating,
    text,
    createdAt: toDate(data.createdAt),
  }
}

/** Yeniden eskiye; sunucu tarihi henüz yazılmamış olan en üste gelir. */
export function newestFirst<T extends { createdAt: Date | null }>(items: T[]): T[] {
  const time = (item: T) => item.createdAt?.getTime() ?? Number.MAX_SAFE_INTEGER
  return [...items].sort((a, b) => time(b) - time(a))
}

/** Ortalama puan, bir ondalık basamak; yorum yoksa 0 */
export function averageRating(reviews: { rating: number }[]): number {
  if (reviews.length === 0) return 0
  const sum = reviews.reduce((total, review) => total + review.rating, 0)
  return Math.round((sum / reviews.length) * 10) / 10
}
