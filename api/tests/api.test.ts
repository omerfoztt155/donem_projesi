import type { Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import type { ApiErrorResponse, ApiResponse, PaginatedResponse } from '../../types/api'
import type {
  Product,
  ProductFilters,
  ProductSummary,
  SearchSuggestions,
} from '../../types/catalog'
import type { HomeData } from '../../types/home'
import { createApp } from '../src/app'
import { products } from '../src/data'

let server: Server
let baseUrl: string

beforeAll(async () => {
  // 0: işletim sistemi boş bir port seçer, böylece 3001 doluyken de test çalışır.
  server = createApp().listen(0)
  await new Promise((resolve) => server.once('listening', resolve))
  baseUrl = `http://localhost:${(server.address() as AddressInfo).port}/api`
})

afterAll(() => new Promise((resolve) => server.close(resolve)))

async function get<T>(path: string, status = 200): Promise<T> {
  const response = await fetch(baseUrl + path)
  expect(response.status, path).toBe(status)
  return (await response.json()) as T
}

const list = (query: string) => get<PaginatedResponse<ProductSummary>>(`/products?${query}`)
const priceOf = (p: ProductSummary) => p.salePrice ?? p.price
const firstProduct = products[0] as Product

describe('GET /products', () => {
  it('varsayılan olarak ilk 24 ürünü döner', async () => {
    const { data, meta } = await list('')
    expect(data).toHaveLength(24)
    expect(meta).toMatchObject({ page: 1, pageSize: 24, totalItems: products.length })
    expect(data[0]).not.toHaveProperty('description')
  })

  it('sayfalar birbirini tekrar etmez ve bütün ürünleri kapsar', async () => {
    const { meta } = await list('pageSize=50')
    const slugs: string[] = []
    for (let page = 1; page <= meta.totalPages; page++) {
      slugs.push(...(await list(`pageSize=50&page=${page}`)).data.map((p) => p.slug))
    }
    expect(new Set(slugs).size).toBe(products.length)
    expect(slugs).toHaveLength(products.length)
  })

  it('son sayfadan sonrası boş liste döner', async () => {
    expect((await list('page=999')).data).toEqual([])
  })

  it('kategori, renk ve stoktaki bedene göre filtreler', async () => {
    const { data } = await list('category=bot&color=siyah&size=40&pageSize=60')
    expect(data.length).toBeGreaterThan(0)
    for (const p of data) {
      expect(p.category).toBe('bot')
      expect(p.colors.map((c) => c.slug)).toContain('siyah')
      expect(p.sizes).toContainEqual({ label: '40', inStock: true })
    }
  })

  it('virgüllü ve tekrarlı çoklu seçim aynı sonucu verir', async () => {
    const comma = await list('category=bot,corap')
    const repeated = await list('category=bot&category=corap')
    expect(comma.meta.totalItems).toBeGreaterThan(0)
    expect(repeated).toEqual(comma)
  })

  it('kadın filtresi unisex ürünleri de içerir', async () => {
    const { data } = await list('gender=women&pageSize=60')
    expect(new Set(data.map((p) => p.gender))).toEqual(new Set(['women', 'unisex']))
  })

  it('fiyat aralığını indirimli fiyata göre uygular ve sıralar', async () => {
    const { data } = await list('minPrice=1000&maxPrice=2500&sort=price-asc&pageSize=60')
    const prices = data.map(priceOf)
    expect(prices.length).toBeGreaterThan(0)
    expect(Math.min(...prices)).toBeGreaterThanOrEqual(1000)
    expect(Math.max(...prices)).toBeLessThanOrEqual(2500)
    expect(prices).toEqual([...prices].sort((a, b) => a - b))
  })

  it('yeni ve çok satan sıralamaları çalışır', async () => {
    const dates = (await list('sort=newest&pageSize=60')).data.map((p) => p.createdAt)
    expect(dates).toEqual([...dates].sort().reverse())
    const sold = (await list('sort=best-selling&pageSize=60')).data.map((p) => p.soldCount)
    expect(sold).toEqual([...sold].sort((a, b) => b - a))
  })

  it('aramada Türkçe harf ve büyük/küçük harf fark etmez', async () => {
    const turkish = await list(`search=${encodeURIComponent('BAĞCIKSIZ')}`)
    expect(turkish.meta.totalItems).toBeGreaterThan(0)
    expect(await list('search=bagciksiz')).toEqual(turkish)
  })

  it('slug listesiyle seçili ürünleri getirir, bilinmeyeni atlar', async () => {
    const { data } = await list(`slug=${firstProduct.slug},kaldirilmis-urun`)
    expect(data.map((p) => p.slug)).toEqual([firstProduct.slug])
  })

  it.each([
    ['page=0', 'page'],
    ['page=abc', 'page'],
    ['page=1&page=2', 'page'],
    ['pageSize=61', 'pageSize'],
    ['sort=ucuz', 'sort'],
    ['gender=robot', 'gender'],
    ['category=yok', 'category'],
    ['color=yok', 'color'],
    ['size=99', 'size'],
    ['minPrice=-5', 'minPrice'],
    ['minPrice=500&maxPrice=100', 'minPrice'],
    ['onSale=belki', 'onSale'],
    ['renk=siyah', 'renk'],
  ])('hatalı sorguda 400 döner: %s', async (query, field) => {
    const { error } = await get<ApiErrorResponse>(`/products?${query}`, 400)
    expect(error.code).toBe('BAD_REQUEST')
    expect(error.details?.map((detail) => detail.field)).toContain(field)
  })
})

describe('ürün detayı', () => {
  it('ürünün tamamını döner', async () => {
    const { data } = await get<ApiResponse<Product>>(`/products/${firstProduct.slug}`)
    expect(data).toEqual(firstProduct)
  })

  it('benzer ürünlerde ürünün kendisi bulunmaz', async () => {
    const { data } = await get<ApiResponse<ProductSummary[]>>(
      `/products/${firstProduct.slug}/related`,
    )
    expect(data).toHaveLength(8)
    expect(data.map((p) => p.slug)).not.toContain(firstProduct.slug)
  })

  it('filtre seçeneklerini sayılarıyla döner', async () => {
    const { data } = await get<ApiResponse<ProductFilters>>('/products/filters?category=bot')
    const { meta } = await list('category=bot')
    expect(data.categories).toEqual([{ value: 'bot', label: 'Bot', count: meta.totalItems }])
    expect(data.price.min).toBeLessThanOrEqual(data.price.max)
  })
})

describe('beden filtresi', () => {
  it('bedenleri küçükten büyüğe sıralar', async () => {
    const sizesOf = async (category: string) => {
      const { data } = await get<ApiResponse<ProductFilters>>(
        `/products/filters?category=${category}&gender=men`,
      )
      return data.sizes.map((size) => size.value)
    }
    expect(await sizesOf('corap')).toEqual(['35-38', '39-42', '43-46'])
    const shoes = await sizesOf('bot')
    expect(shoes).toEqual([...shoes].sort((a, b) => Number(a) - Number(b)))
  })
})

describe('diğer uçlar', () => {
  it.each(['categories', 'brands', 'campaigns'])('/%s liste ve detay döner', async (path) => {
    const { data } = await get<ApiResponse<{ slug: string }[]>>(`/${path}`)
    const first = data[0]
    expect(first).toBeDefined()
    const detail = await get<ApiResponse<{ slug: string }>>(`/${path}/${first?.slug}`)
    expect(detail.data).toEqual(first)
  })

  it('/home koleksiyonları ürünleriyle döner', async () => {
    const { data } = await get<ApiResponse<HomeData>>('/home')
    expect(data.banners.length).toBeGreaterThan(0)
    for (const collection of data.featuredCollections) {
      expect(collection.products.length).toBeGreaterThan(0)
      expect(collection).not.toHaveProperty('productSlugs')
    }
  })

  it('/search/suggestions eşleşmeleri döner, kısa aramada 400 verir', async () => {
    const { data } = await get<ApiResponse<SearchSuggestions>>('/search/suggestions?q=bot')
    expect(data.products.length).toBeGreaterThan(0)
    expect(data.categories).toContainEqual({ slug: 'bot', name: 'Bot' })
    await get('/search/suggestions?q=b', 400)
    await get('/search/suggestions', 400)
  })
})

describe('hatalar ve CORS', () => {
  it.each([
    '/products/yok',
    '/products/yok/related',
    '/categories/yok',
    '/brands/yok',
    '/campaigns/yok',
    '/olmayan-adres',
  ])('%s için 404 döner', async (path) => {
    const { error } = await get<ApiErrorResponse>(path, 404)
    expect(error.code).toBe('NOT_FOUND')
  })

  it('çözülemeyen adreste 400 döner', async () => {
    await get('/products/%E0', 400)
  })

  it('yalnızca izin verilen kaynağa CORS başlığı ekler', async () => {
    const originHeader = async (origin: string) =>
      (await fetch(`${baseUrl}/home`, { headers: { origin } })).headers.get(
        'access-control-allow-origin',
      )
    expect(await originHeader('http://localhost:3000')).toBe('http://localhost:3000')
    expect(await originHeader('http://baska-site.test')).toBeNull()
  })
})
