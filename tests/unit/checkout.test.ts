import { describe, expect, it } from 'vitest'
import type { CartItem } from '../../types/cart'
import {
  EXPRESS_SHIPPING_FEE,
  orderNumber,
  orderTotals,
  readOrder,
  shippingOptions,
} from '../../utils/checkout'
import {
  addressLineError,
  cardNumberError,
  cvcError,
  expiryError,
  formatCardNumber,
  formatExpiry,
  normalizePhone,
  passesLuhn,
  phoneError,
  postalCodeError,
  termsError,
} from '../../utils/form-validation'

const line = (price: number, salePrice: number | null, quantity = 1): CartItem => ({
  id: `urun-${price}`,
  productSlug: 'urun',
  name: 'Ürün',
  image: { src: '/images/products/kosu-1-mavi.webp', alt: '' },
  color: { slug: 'mavi', name: 'Mavi', hex: '#3f7cc4' },
  size: '40',
  price,
  salePrice,
  quantity,
})

describe('adres doğrulama', () => {
  it('telefon 05 ile başlayan 11 rakam; boşluk ve baştaki 0 eksikliği tolere edilir', () => {
    expect(normalizePhone('532 123 45 67')).toBe('05321234567')
    expect(phoneError('0532 123 45 67')).toBe('')
    expect(phoneError('0212 123 45 67')).not.toBe('')
    expect(phoneError('')).not.toBe('')
  })

  it('posta kodu 5 rakam, açık adres 10-200 karakter', () => {
    expect(postalCodeError('34710')).toBe('')
    expect(postalCodeError('3471')).not.toBe('')
    expect(addressLineError('kısa')).not.toBe('')
    expect(addressLineError('Örnek Mah. Deneme Sok. No: 1')).toBe('')
  })
})

describe('kart doğrulama', () => {
  it('Luhn algoritması', () => {
    expect(passesLuhn('4242424242424242')).toBe(true)
    expect(passesLuhn('4242424242424241')).toBe(false)
  })

  it('kart numarası 16 rakam ve Luhn geçerli', () => {
    expect(cardNumberError('4242 4242 4242 4242')).toBe('')
    expect(cardNumberError('4242 4242 4242 4241')).not.toBe('')
    expect(cardNumberError('4242')).not.toBe('')
  })

  it('son kullanma tarihi geçmiş olamaz, ay 01-12', () => {
    const now = new Date(2026, 11, 22)
    expect(expiryError('12/26', now)).toBe('')
    expect(expiryError('11/26', now)).toBe('Kartın süresi dolmuş.')
    expect(expiryError('13/27', now)).not.toBe('')
    expect(expiryError('1227', now)).not.toBe('')
  })

  it('güvenlik kodu, koşul onayı ve biçimlendirme', () => {
    expect(cvcError('123')).toBe('')
    expect(cvcError('12')).not.toBe('')
    expect(termsError(false)).not.toBe('')
    expect(formatCardNumber('4242a42424242424299')).toBe('4242 4242 4242 4242')
    expect(formatExpiry('1227')).toBe('12/27')
  })
})

describe('sipariş tutarı', () => {
  it('standart kargo 1.500 TL altında 89 TL, üstünde ücretsiz; hızlı kargo hep ücretli', () => {
    expect(shippingOptions(1000).map((option) => option.fee)).toEqual([89, EXPRESS_SHIPPING_FEE])
    expect(shippingOptions(1500)[0]?.fee).toBe(0)
  })

  it('indirim ve kargo toplamı doğru hesaplanır', () => {
    const items = [line(1000, 800, 2), line(500, null)]
    expect(orderTotals(items, 'standard')).toEqual({
      subtotal: 2500,
      discount: 400,
      shipping: 0,
      total: 2100,
    })
    expect(orderTotals(items, 'express').total).toBe(2100 + EXPRESS_SHIPPING_FEE)
    expect(orderTotals([], 'express').shipping).toBe(0)
  })
})

describe('sipariş belgesi okuma', () => {
  const document = {
    userId: 'ayse',
    items: [line(1000, null), { bozuk: true }],
    address: {
      title: 'Ev',
      fullName: 'Ayşe',
      phone: '05321234567',
      city: 'İstanbul',
      district: 'Kadıköy',
      line: 'Örnek Mah. No: 1',
      postalCode: '34710',
    },
    shipping: { method: 'standard', label: 'Standart kargo', fee: 89 },
    payment: { method: 'card' },
    totals: { subtotal: 1000, discount: 0, shipping: 89, total: 1089 },
    status: 'received',
    createdAt: { toDate: () => new Date(2026, 11, 22) },
  }

  it('geçerli belgeyi okur, bozuk satırı atar, tarihi çevirir', () => {
    const order = readOrder('abcdefgh123', document)
    expect(order?.items).toHaveLength(1)
    expect(order?.createdAt?.getFullYear()).toBe(2026)
    expect(orderNumber('abcdefgh123')).toBe('ABCDEFGH')
  })

  it('eksik alanlı belgeyi reddeder', () => {
    expect(readOrder('x', { ...document, address: { title: 'Ev' } })).toBeNull()
    expect(readOrder('x', null)).toBeNull()
  })
})
