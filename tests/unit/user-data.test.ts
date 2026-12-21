import { describe, expect, it } from 'vitest'
import type { CartItem } from '../../types/cart'
import { authErrorMessage } from '../../utils/auth-errors'
import {
  MAX_CART_LINES,
  mergeCartItems,
  mergeFavorites,
  readCartItems,
  readFavoriteSlugs,
} from '../../utils/user-data'

const line = (id: string, quantity = 1): CartItem => ({
  id,
  productSlug: 'urun',
  name: 'Ürün',
  image: { src: '/images/products/kosu-1-mavi.webp', alt: '' },
  color: { slug: 'mavi', name: 'Mavi', hex: '#3f7cc4' },
  size: '40',
  price: 1000,
  salePrice: null,
  quantity,
})

describe('sepet birleştirme', () => {
  it('aynı satırın adetlerini toplar, farklı satırları ekler', () => {
    const merged = mergeCartItems([line('a', 2), line('b')], [line('a', 3), line('c')])
    expect(merged.map((item) => [item.id, item.quantity])).toEqual([
      ['a', 5],
      ['c', 1],
      ['b', 1],
    ])
  })

  it('adet 10u, satır sayısı sınırı aşmaz', () => {
    expect(mergeCartItems([line('a', 8)], [line('a', 7)])[0]?.quantity).toBe(10)
    const many = Array.from({ length: 60 }, (_, i) => line(`s${i}`))
    expect(mergeCartItems(many, [])).toHaveLength(MAX_CART_LINES)
  })

  it('girdileri değiştirmez', () => {
    const saved = [line('a', 1)]
    mergeCartItems([line('a', 1)], saved)
    expect(saved[0]?.quantity).toBe(1)
  })
})

describe('favori birleştirme ve okuma', () => {
  it('tekrar edenleri bir kez tutar', () => {
    expect(mergeFavorites(['b', 'c'], ['a', 'b'])).toEqual(['a', 'b', 'c'])
  })

  it('Firestore belgesini denetleyerek okur', () => {
    expect(readCartItems(undefined)).toEqual([])
    expect(readCartItems({ items: [line('a'), { id: 'bozuk' }] })).toHaveLength(1)
    expect(readFavoriteSlugs({ slugs: ['a', 3, null] })).toEqual(['a'])
    expect(readFavoriteSlugs({ slugs: 'a' })).toEqual([])
  })
})

describe('auth hata mesajları', () => {
  it('bilinen kodu Türkçeye çevirir, bilinmeyende genel mesaj verir', () => {
    expect(authErrorMessage({ code: 'auth/email-already-in-use' })).toContain('zaten')
    expect(authErrorMessage(new Error('x'))).toBe('Bir sorun oluştu. Lütfen tekrar dene.')
  })
})
