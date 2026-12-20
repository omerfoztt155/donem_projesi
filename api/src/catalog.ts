import type {
  FilterOption,
  Gender,
  Product,
  ProductFilters,
  ProductSort,
  ProductSummary,
} from '../../types/catalog'
import { brands, categories } from './data'
import type { ProductFilterQuery } from './query'

const GENDER_LABELS: Record<Gender, string> = {
  women: 'Kadın',
  men: 'Erkek',
  unisex: 'Unisex',
  kids: 'Çocuk',
}

/** "Çizgili BOT" ile "cizgili bot" aynı sonucu versin diye Türkçe harfleri sadeleştirir. */
export function normalizeText(text: string): string {
  return text
    .toLocaleLowerCase('tr')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replaceAll('ı', 'i')
}

export function effectivePrice(product: Product): number {
  return product.salePrice ?? product.price
}

export function toSummary(product: Product): ProductSummary {
  const { description: _d, features: _f, material: _m, ...summary } = product
  return summary
}

const nameOf = (items: { slug: string; name: string }[], slug: string) =>
  items.find((item) => item.slug === slug)?.name ?? slug

export function matchesSearch(product: Product, search: string): boolean {
  const haystack = normalizeText(
    [
      product.name,
      nameOf(categories, product.category),
      nameOf(brands, product.brand),
      ...product.colors.map((color) => color.name),
    ].join(' '),
  )
  return normalizeText(search)
    .split(/\s+/)
    .every((word) => haystack.includes(word))
}

/** Unisex ürünler hem kadın hem erkek listesinde görünür. */
function matchesGender(product: Product, genders: Gender[]): boolean {
  if (genders.length === 0 || genders.includes(product.gender)) return true
  return product.gender === 'unisex' && (genders.includes('women') || genders.includes('men'))
}

const includesOrEmpty = (selected: string[], value: string) =>
  selected.length === 0 || selected.includes(value)

export function filterProducts(products: Product[], query: ProductFilterQuery): Product[] {
  return products.filter((product) => {
    const price = effectivePrice(product)
    return (
      includesOrEmpty(query.slug, product.slug) &&
      includesOrEmpty(query.category, product.category) &&
      includesOrEmpty(query.brand, product.brand) &&
      matchesGender(product, query.gender) &&
      (query.campaign.length === 0 || query.campaign.some((c) => product.campaigns.includes(c))) &&
      (query.color.length === 0 || product.colors.some((c) => query.color.includes(c.slug))) &&
      (query.size.length === 0 ||
        product.sizes.some((s) => s.inStock && query.size.includes(s.label))) &&
      (query.minPrice === undefined || price >= query.minPrice) &&
      (query.maxPrice === undefined || price <= query.maxPrice) &&
      (!query.onSale || product.salePrice !== null) &&
      (query.search === '' || matchesSearch(product, query.search))
    )
  })
}

const COMPARATORS: Record<ProductSort, (a: Product, b: Product) => number> = {
  recommended: () => 0,
  'price-asc': (a, b) => effectivePrice(a) - effectivePrice(b),
  'price-desc': (a, b) => effectivePrice(b) - effectivePrice(a),
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  'best-selling': (a, b) => b.soldCount - a.soldCount,
}

export function sortProducts(products: Product[], sort: ProductSort): Product[] {
  return [...products].sort(COMPARATORS[sort])
}

/** Önce aynı kategori, sonra aynı marka; eşitlikte çok satan öne geçer. */
export function relatedProducts(products: Product[], source: Product, limit = 8): Product[] {
  const score = (product: Product) =>
    (product.category === source.category ? 2 : 0) + (product.brand === source.brand ? 1 : 0)

  return products
    .filter((product) => product.id !== source.id && score(product) > 0)
    .sort((a, b) => score(b) - score(a) || b.soldCount - a.soldCount)
    .slice(0, limit)
}

/** Filtrede önce ayakkabı numaraları, sonra "35-38" gibi çorap aralıkları görünür. */
function sizeRank(label: string): number {
  const number = Number.parseInt(label, 10)
  return label.includes('-') ? 1_000 + number : number
}

function countOptions(entries: { value: string; label: string }[]): FilterOption[] {
  const options = new Map<string, FilterOption>()
  for (const { value, label } of entries) {
    const option = options.get(value) ?? { value, label, count: 0 }
    option.count += 1
    options.set(value, option)
  }
  return [...options.values()]
}

export function buildFilters(products: Product[]): ProductFilters {
  const colors = products.flatMap((p) => p.colors)
  const hexBySlug = new Map(colors.map((color) => [color.slug, color.hex]))
  const prices = products.map(effectivePrice)

  return {
    categories: countOptions(
      products.map((p) => ({ value: p.category, label: nameOf(categories, p.category) })),
    ),
    brands: countOptions(products.map((p) => ({ value: p.brand, label: nameOf(brands, p.brand) }))),
    genders: countOptions(
      products.map((p) => ({ value: p.gender, label: GENDER_LABELS[p.gender] })),
    ),
    colors: countOptions(colors.map((c) => ({ value: c.slug, label: c.name }))).map((option) => ({
      ...option,
      hex: hexBySlug.get(option.value) ?? '',
    })),
    sizes: countOptions(
      products.flatMap((p) =>
        p.sizes.filter((s) => s.inStock).map((s) => ({ value: s.label, label: s.label })),
      ),
    ).sort((a, b) => sizeRank(a.value) - sizeRank(b.value)),
    price: {
      min: prices.length > 0 ? Math.min(...prices) : 0,
      max: prices.length > 0 ? Math.max(...prices) : 0,
    },
  }
}
