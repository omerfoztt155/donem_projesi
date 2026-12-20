import type { LocationQuery, LocationQueryValue } from 'vue-router'
import type { ListingCriteria, ProductSort } from '~/types/catalog'

export const SORT_OPTIONS: readonly { value: ProductSort; label: string }[] = [
  { value: 'recommended', label: 'Önerilen' },
  { value: 'price-asc', label: 'Artan fiyat' },
  { value: 'price-desc', label: 'Azalan fiyat' },
  { value: 'newest', label: 'En yeni' },
  { value: 'best-selling', label: 'Çok satan' },
]

type QueryValue = LocationQueryValue | LocationQueryValue[] | undefined

const toText = (value: QueryValue) => (Array.isArray(value) ? value[0] : value)?.trim() ?? ''

const toList = (value: QueryValue) =>
  (Array.isArray(value) ? value : [value])
    .flatMap((item) => item?.split(',') ?? [])
    .filter((item) => item !== '')

function toInteger(value: QueryValue): number | null {
  const text = toText(value)
  return /^\d{1,9}$/.test(text) ? Number(text) : null
}

/** Adres çubuğundaki sorguyu okur. Elle bozulmuş sıralama veya sayfa değeri varsayılana döner. */
export function parseListingQuery(query: LocationQuery): ListingCriteria {
  return {
    search: toText(query.search),
    selection: {
      category: toList(query.category),
      brand: toList(query.brand),
      gender: toList(query.gender),
      color: toList(query.color),
      size: toList(query.size),
      minPrice: toInteger(query.minPrice),
      maxPrice: toInteger(query.maxPrice),
    },
    sort:
      SORT_OPTIONS.find((option) => option.value === toText(query.sort))?.value ?? 'recommended',
    page: Math.max(toInteger(query.page) ?? 1, 1),
  }
}

/** Ölçütleri adres çubuğuna yazar; varsayılan değerler adresi uzatmasın diye atlanır. */
export function toListingQuery({ search, selection, sort, page }: ListingCriteria) {
  return {
    search: search || undefined,
    ...toFilterQuery(selection),
    sort: sort === 'recommended' ? undefined : sort,
    page: page > 1 ? page : undefined,
  }
}
