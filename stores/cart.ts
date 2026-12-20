import type { CartItem } from '~/types/cart'
import type { ProductSummary } from '~/types/catalog'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])

  const count = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  /** İndirimsiz toplam */
  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0),
  )
  /** İndirimli ürün toplamı; kargo hariç */
  const total = computed(() =>
    items.value.reduce((sum, item) => sum + (item.salePrice ?? item.price) * item.quantity, 0),
  )
  const discount = computed(() => subtotal.value - total.value)
  const shipping = computed(() =>
    items.value.length === 0 || total.value >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_FEE,
  )
  const payable = computed(() => total.value + shipping.value)

  /** Renk veya beden üründe yoksa ya da stokta değilse eklemez ve false döner. */
  function add(product: ProductSummary, colorSlug: string, sizeLabel: string): boolean {
    const color = product.colors.find((item) => item.slug === colorSlug)
    const size = product.sizes.find((item) => item.label === sizeLabel)
    const image = product.images[0]
    if (!color || !size?.inStock || !image) return false

    const id = `${product.slug}-${color.slug}-${size.label}`
    const existing = items.value.find((item) => item.id === id)
    if (existing) {
      setQuantity(id, existing.quantity + 1)
    } else {
      items.value.push({
        id,
        productSlug: product.slug,
        name: productTitle(product),
        image: colorImage(image, color.slug),
        color,
        size: size.label,
        price: product.price,
        salePrice: product.salePrice,
        quantity: 1,
      })
    }
    return true
  }

  function setQuantity(id: string, quantity: number) {
    const item = items.value.find((line) => line.id === id)
    if (item) item.quantity = Math.min(Math.max(quantity, 1), MAX_ITEM_QUANTITY)
  }

  function remove(id: string) {
    items.value = items.value.filter((item) => item.id !== id)
  }

  function clear() {
    items.value = []
  }

  return {
    items,
    count,
    subtotal,
    discount,
    total,
    shipping,
    payable,
    add,
    setQuantity,
    remove,
    clear,
  }
})
