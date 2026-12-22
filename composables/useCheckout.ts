import type { Address, CheckoutStep, ShippingMethod } from '~/types/order'

export const CHECKOUT_STEPS: { key: CheckoutStep; label: string }[] = [
  { key: 'address', label: 'Adres' },
  { key: 'shipping', label: 'Kargo' },
  { key: 'payment', label: 'Ödeme' },
]

/**
 * Ödeme sayfasının adımları ve sipariş oluşturma. Durum yalnızca ödeme sayfasında
 * kullanıldığı için store'da değil burada tutulur.
 */
export function useCheckout() {
  const cart = useCartStore()
  const orders = useOrders()

  const step = ref<CheckoutStep>('address')
  const address = ref<Address | null>(null)
  const shippingMethod = ref<ShippingMethod>('standard')
  const placing = ref(false)
  /** Sipariş oluşturulduktan sonra sepet boşalır; sayfa bunu "sepet boş" sanmasın diye */
  const placedId = ref<string | null>(null)
  const error = ref('')

  const options = computed(() => shippingOptions(cart.total))
  const selectedOption = computed(
    () =>
      options.value.find((option) => option.method === shippingMethod.value) ?? options.value[0]!,
  )
  const totals = computed(() => orderTotals(cart.items, shippingMethod.value))

  /** Yalnızca tamamlanmış adımlara geri dönülebilir. */
  const completed = computed<CheckoutStep[]>(() => {
    const index = CHECKOUT_STEPS.findIndex((item) => item.key === step.value)
    return CHECKOUT_STEPS.slice(0, index).map((item) => item.key)
  })

  function goTo(target: CheckoutStep) {
    if (completed.value.includes(target)) step.value = target
  }

  function saveAddress(value: Address) {
    address.value = value
    step.value = 'shipping'
  }

  function confirmShipping() {
    step.value = 'payment'
  }

  /** Kart bilgisi buraya hiç gelmez: form doğrular, sipariş yalnızca yöntemi kaydeder. */
  async function placeOrder(): Promise<string | null> {
    if (!address.value || cart.items.length === 0) return null
    placing.value = true
    error.value = ''
    const result = await orders.create({
      items: cart.items,
      address: address.value,
      shipping: {
        method: selectedOption.value.method,
        label: selectedOption.value.label,
        fee: selectedOption.value.fee,
      },
      payment: { method: 'card' },
      totals: totals.value,
    })
    placing.value = false
    if (result.error !== null) {
      error.value = result.error
      return null
    }
    placedId.value = result.data
    cart.clear()
    return result.data
  }

  return {
    step,
    address,
    shippingMethod,
    options,
    selectedOption,
    totals,
    completed,
    placing,
    placedId,
    error,
    goTo,
    saveAddress,
    confirmShipping,
    placeOrder,
  }
}
