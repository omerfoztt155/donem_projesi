import { describe, expect, it } from 'vitest'
import { ratingError, reviewTextError } from '../../utils/form-validation'
import { averageRating, newestFirst, readReview, reviewId } from '../../utils/review'

describe('yorum doğrulama', () => {
  it('puan 1-5 arası tam sayı olmalı', () => {
    expect(ratingError(0)).not.toBe('')
    expect(ratingError(6)).not.toBe('')
    expect(ratingError(3.5)).not.toBe('')
    expect(ratingError(1)).toBe('')
    expect(ratingError(5)).toBe('')
  })

  it('yorum metni boşluklar atılınca 10-500 karakter olmalı', () => {
    expect(reviewTextError('   kısa    ')).not.toBe('')
    expect(reviewTextError('a'.repeat(501))).not.toBe('')
    expect(reviewTextError('Rahat bir ayakkabı.')).toBe('')
  })
})

describe('yorum yardımcıları', () => {
  it('belge kimliği ürün ve kullanıcıdan oluşur', () => {
    expect(reviewId('kanvas-bot', 'u1')).toBe('kanvas-bot_u1')
  })

  it('geçerli belgeyi okur, bozuk belgeyi atar', () => {
    const data = {
      productSlug: 'urun',
      productName: 'Ürün',
      userId: 'u1',
      displayName: 'Ayşe',
      rating: 4,
      text: 'Gayet rahat bir ayakkabı.',
      createdAt: new Date('2026-01-02'),
    }
    expect(readReview('urun_u1', data)).toMatchObject({ id: 'urun_u1', rating: 4 })
    expect(readReview('x', { ...data, rating: 7 })).toBeNull()
    expect(readReview('x', { ...data, text: 1 })).toBeNull()
    expect(readReview('x', null)).toBeNull()
  })

  it('yeniden eskiye sıralar; tarihi henüz yazılmamış olan en üstte', () => {
    const items = [
      { id: 'eski', createdAt: new Date('2026-01-01') },
      { id: 'yeni', createdAt: new Date('2026-03-01') },
      { id: 'bekleyen', createdAt: null },
    ]
    expect(newestFirst(items).map((item) => item.id)).toEqual(['bekleyen', 'yeni', 'eski'])
  })

  it('ortalama puanı bir ondalıkla hesaplar', () => {
    expect(averageRating([])).toBe(0)
    expect(averageRating([{ rating: 5 }, { rating: 4 }, { rating: 4 }])).toBe(4.3)
  })
})
