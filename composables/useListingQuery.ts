import type { ListingCriteria } from '~/types/catalog'

/** Liste ölçütlerini adres çubuğundan okur ve oraya yazar. */
export function useListingQuery() {
  const route = useRoute()
  const criteria = computed(() => parseListingQuery(route.query))

  function linkFor(change: Partial<ListingCriteria>) {
    // Filtre veya sıralama değişince ilk sayfaya dönülür.
    const next = { ...criteria.value, page: 1, ...change }
    return { path: route.path, query: toListingQuery(next) }
  }

  const update = (change: Partial<ListingCriteria>) => navigateTo(linkFor(change))

  return { criteria, linkFor, update }
}
