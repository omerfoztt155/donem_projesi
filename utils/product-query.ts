import type { ProductFilterSelection } from '~/types/catalog'

export function emptyFilterSelection(): ProductFilterSelection {
  return {
    category: [],
    brand: [],
    gender: [],
    color: [],
    size: [],
    minPrice: null,
    maxPrice: null,
  }
}

/** Seçimi API parametrelerine çevirir: diziler virgülle birleşir, boş olanlar gönderilmez. */
export function toFilterQuery(selection: ProductFilterSelection) {
  const join = (values: string[]) => values.join(',') || undefined

  return {
    category: join(selection.category),
    brand: join(selection.brand),
    gender: join(selection.gender),
    color: join(selection.color),
    size: join(selection.size),
    minPrice: selection.minPrice ?? undefined,
    maxPrice: selection.maxPrice ?? undefined,
  }
}
