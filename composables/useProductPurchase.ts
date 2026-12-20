import type { MaybeRefOrGetter } from 'vue'
import type { ProductSummary } from '~/types/catalog'

/** Beden seçimi ve sepete ekleme; ürün sayfası ile hızlı ekleme paneli ortak kullanır. */
export function useProductPurchase(
  product: MaybeRefOrGetter<ProductSummary | null>,
  colorSlug: MaybeRefOrGetter<string>,
) {
  const cart = useCartStore()
  const ui = useUiStore()

  const size = ref<string | null>(null)
  const error = ref('')

  watch(
    () => toValue(product),
    (value) => {
      const [first, ...others] = value?.sizes ?? []
      // Tek bedenli üründe seçim yaptırmaya gerek yok.
      size.value = first?.inStock && others.length === 0 ? first.label : null
      error.value = ''
    },
    { immediate: true },
  )
  watch(size, () => (error.value = ''))

  function addToCart() {
    const value = toValue(product)
    if (!value) return
    if (!size.value) error.value = 'Önce bedenini seç.'
    else if (cart.add(value, toValue(colorSlug), size.value)) ui.open('cart')
    else error.value = 'Bu seçenek şu anda stokta yok.'
  }

  return { size, error, addToCart }
}
