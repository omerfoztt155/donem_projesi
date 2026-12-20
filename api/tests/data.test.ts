import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { brands, campaigns, categories, home, products } from '../src/data'

const slugsOf = (items: { slug: string }[]) => items.map((item) => item.slug)

describe('örnek veri', () => {
  it('ders belgesindeki alt sınırları karşılar', () => {
    expect(products.length).toBeGreaterThanOrEqual(100)
    expect(categories.length).toBeGreaterThanOrEqual(10)
    expect(brands.length).toBeGreaterThanOrEqual(8)
  })

  it('tekrar eden slug içermez', () => {
    for (const items of [products, categories, brands, campaigns]) {
      expect(new Set(slugsOf(items)).size).toBe(items.length)
    }
  })

  it('ürünler var olan kategori, marka ve kampanyalara bağlıdır', () => {
    for (const product of products) {
      expect(slugsOf(categories)).toContain(product.category)
      expect(slugsOf(brands)).toContain(product.brand)
      for (const campaign of product.campaigns) expect(slugsOf(campaigns)).toContain(campaign)
    }
  })

  it('her ürünün geçerli fiyatı, rengi, stoğu ve görseli vardır', () => {
    for (const product of products) {
      expect(product.price).toBeGreaterThan(0)
      if (product.salePrice !== null) expect(product.salePrice).toBeLessThan(product.price)
      expect(product.colors.length).toBeGreaterThan(0)
      expect(product.sizes.some((size) => size.inStock)).toBe(true)
      expect(product.images.length).toBeGreaterThan(0)
    }
  })

  it('bütün görsel dosyaları public klasöründedir', () => {
    const images = [
      ...products.flatMap((p) =>
        p.images.flatMap(({ src }) =>
          p.colors.map((c) => ({ src: src.replace('{color}', c.slug) })),
        ),
      ),
      ...[...categories, ...campaigns, ...home.banners, ...home.tiles].map((item) => item.image),
    ]
    for (const src of new Set(images.map((image) => image.src))) {
      expect(existsSync(new URL(`../../public${src}`, import.meta.url)), src).toBe(true)
    }
  })

  it('ana sayfa koleksiyonları var olan ürünleri gösterir', () => {
    for (const collection of home.featuredCollections) {
      expect(slugsOf(products)).toEqual(expect.arrayContaining(collection.productSlugs))
    }
  })
})
