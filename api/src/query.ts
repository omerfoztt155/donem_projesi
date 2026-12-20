import type { ApiErrorDetail } from '../../types/api'
import type { Gender, ProductSort } from '../../types/catalog'
import { brands, campaigns, categories, products } from './data'
import { badRequest } from './errors'

type RawQuery = Record<string, unknown>

const GENDERS: readonly Gender[] = ['women', 'men', 'unisex', 'kids']
const SORTS: readonly ProductSort[] = [
  'recommended',
  'price-asc',
  'price-desc',
  'newest',
  'best-selling',
]
const COLORS = [...new Set(products.flatMap((p) => p.colors.map((c) => c.slug)))]
const SIZES = [...new Set(products.flatMap((p) => p.sizes.map((s) => s.label)))]

const MAX_PAGE_SIZE = 60
const MAX_SEARCH_LENGTH = 100

export interface ProductFilterQuery {
  category: string[]
  brand: string[]
  campaign: string[]
  gender: Gender[]
  color: string[]
  size: string[]
  minPrice?: number
  maxPrice?: number
  onSale: boolean
  /** Belirli ürünler; favoriler sayfası kullanır */
  slug: string[]
  search: string
}

export interface ProductListQuery extends ProductFilterQuery {
  sort: ProductSort
  page: number
  pageSize: number
}

/** Sorguyu okur ve bütün hataları toplar; böylece istemci hepsini tek yanıtta görür. */
class QueryReader {
  private readonly errors: ApiErrorDetail[] = []

  constructor(
    private readonly query: RawQuery,
    allowed: readonly string[],
  ) {
    for (const field of Object.keys(query)) {
      if (!allowed.includes(field)) this.fail(field, 'Bilinmeyen parametre.')
    }
  }

  fail(field: string, message: string): void {
    this.errors.push({ field, message })
  }

  text(field: string): string | undefined {
    const value = this.query[field]
    if (value === undefined) return undefined
    if (typeof value !== 'string') {
      this.fail(field, 'Yalnızca bir kez gönderilebilir.')
      return undefined
    }
    return value.trim()
  }

  /** Hem ?color=siyah,beyaz hem ?color=siyah&color=beyaz biçimini destekler. */
  list<T extends string>(field: string, allowed: readonly T[]): T[] {
    const raw = this.query[field]
    if (raw === undefined) return []

    const values = (Array.isArray(raw) ? raw : [raw]).flatMap((v) => String(v).split(','))
    const result: T[] = []
    for (const value of values) {
      const match = allowed.find((option) => option === value.trim())
      if (match === undefined) this.fail(field, `Geçersiz değer: "${value}".`)
      else result.push(match)
    }
    return result
  }

  oneOf<T extends string>(field: string, allowed: readonly T[], fallback: T): T {
    const value = this.text(field)
    if (value === undefined) return fallback
    const match = allowed.find((option) => option === value)
    if (match === undefined) this.fail(field, `Şunlardan biri olmalı: ${allowed.join(', ')}.`)
    return match ?? fallback
  }

  integer(field: string, min: number, max = Number.MAX_SAFE_INTEGER): number | undefined {
    const value = this.text(field)
    if (value === undefined) return undefined
    const number = Number(value)
    if (!/^\d+$/.test(value) || number < min || number > max) {
      const range = max === Number.MAX_SAFE_INTEGER ? `en az ${min}` : `${min}-${max} arasında`
      this.fail(field, `Tam sayı ve ${range} olmalı.`)
      return undefined
    }
    return number
  }

  throwIfInvalid(): void {
    if (this.errors.length > 0) throw badRequest(this.errors)
  }
}

const FILTER_FIELDS = [
  'category',
  'brand',
  'campaign',
  'gender',
  'color',
  'size',
  'minPrice',
  'maxPrice',
  'onSale',
  'search',
  'slug',
] as const

function readFilters(reader: QueryReader): ProductFilterQuery {
  const slugs = (items: { slug: string }[]) => items.map((item) => item.slug)

  const filters: ProductFilterQuery = {
    category: reader.list('category', slugs(categories)),
    brand: reader.list('brand', slugs(brands)),
    campaign: reader.list('campaign', slugs(campaigns)),
    gender: reader.list('gender', GENDERS),
    color: reader.list('color', COLORS),
    size: reader.list('size', SIZES),
    minPrice: reader.integer('minPrice', 0),
    maxPrice: reader.integer('maxPrice', 0),
    onSale: reader.oneOf('onSale', ['true', 'false'], 'false') === 'true',
    search: reader.text('search') ?? '',
    // Kaldırılmış bir ürün favorilerde kalmış olabilir; bilinmeyen slug bu yüzden hata sayılmaz.
    slug: (reader.text('slug') ?? '').split(',').filter((value) => value !== ''),
  }

  if (filters.search.length > MAX_SEARCH_LENGTH) {
    reader.fail('search', `En fazla ${MAX_SEARCH_LENGTH} karakter olabilir.`)
  }
  if (
    filters.minPrice !== undefined &&
    filters.maxPrice !== undefined &&
    filters.minPrice > filters.maxPrice
  ) {
    reader.fail('minPrice', 'maxPrice değerinden büyük olamaz.')
  }
  return filters
}

export function parseProductListQuery(query: RawQuery): ProductListQuery {
  const reader = new QueryReader(query, [...FILTER_FIELDS, 'sort', 'page', 'pageSize'])
  const result: ProductListQuery = {
    ...readFilters(reader),
    sort: reader.oneOf('sort', SORTS, 'recommended'),
    page: reader.integer('page', 1) ?? 1,
    pageSize: reader.integer('pageSize', 1, MAX_PAGE_SIZE) ?? 24,
  }
  reader.throwIfInvalid()
  return result
}

export function parseProductFilterQuery(query: RawQuery): ProductFilterQuery {
  const reader = new QueryReader(query, FILTER_FIELDS)
  const result = readFilters(reader)
  reader.throwIfInvalid()
  return result
}

export function parseSuggestionQuery(query: RawQuery): string {
  const reader = new QueryReader(query, ['q'])
  const term = reader.text('q') ?? ''
  if (term.length < 2 || term.length > MAX_SEARCH_LENGTH) {
    reader.fail('q', `2-${MAX_SEARCH_LENGTH} karakter arasında olmalı.`)
  }
  reader.throwIfInvalid()
  return term
}
