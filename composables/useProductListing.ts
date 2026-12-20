import type { ProductScope } from '~/types/catalog'

/**
 * Listeleme sayfalarının ortak veri çekme adımı.
 * Adres değiştikçe (filtre, sayfa, geri tuşu) ürünler yeniden yüklenir.
 */
export function useProductListing(scope: ProductScope = {}) {
  const route = useRoute()
  const products = useProductsStore()

  return useAsyncData(
    `listing:${route.path}`,
    async () => {
      await products.load(scope, parseListingQuery(route.query))
      return true
    },
    // lazy: tarayıcıda sayfa hemen açılır ve iskelet gösterir; sunucu yine veriyi bekler.
    { watch: [() => route.query], lazy: true },
  )
}
