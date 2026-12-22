<script setup lang="ts">
import type { Address, CheckoutStep } from '~/types/order'

definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart-not-empty'] })
useSeoMeta({
  title: 'Ödeme',
  description: 'Adres, kargo ve ödeme adımlarıyla siparişini tamamla.',
  robots: 'noindex',
})

const cart = useCartStore()
const ui = useUiStore()
const toast = useToast()
const checkout = useCheckout()
const saved = useAddresses()

/** Kayıtlı adreslerden seçilen; 'new' yeni adres formunu açar */
const addressChoice = ref<string>('new')
const rememberAddress = ref(true)
const addressesLoading = ref(true)

onMounted(async () => {
  const result = await saved.load()
  addressesLoading.value = false
  const first = result.data?.[0]
  if (first) addressChoice.value = first.id
})

function useSavedAddress() {
  const choice = saved.addresses.value.find((item) => item.id === addressChoice.value)
  if (!choice) return
  const { id: _id, ...address } = choice
  checkout.saveAddress(address)
}

async function useNewAddress(address: Address) {
  if (rememberAddress.value) {
    const result = await saved.save(address)
    if (result.error !== null) toast.show(result.error, 'danger')
  }
  checkout.saveAddress(address)
}

const headings: Record<CheckoutStep, string> = {
  address: 'Teslimat adresi',
  shipping: 'Kargo seçeneği',
  payment: 'Ödeme',
}
const heading = useTemplateRef<HTMLHeadingElement>('heading')

// Adım değişince odak yeni başlığa gelir; klavye ve ekran okuyucu kullanıcısı yerini kaybetmez.
watch(checkout.step, async () => {
  await nextTick()
  heading.value?.focus()
})

// Sayfa doğrudan açıldıysa middleware sepeti henüz bilmiyordu; sepet okununca burada bakılır.
watch(
  () => ui.userDataReady && cart.items.length === 0 && !checkout.placedId.value,
  (empty) => {
    if (empty) navigateTo('/sepet', { replace: true })
  },
  { immediate: true },
)

async function pay() {
  const id = await checkout.placeOrder()
  if (!id) {
    toast.show(checkout.error.value, 'danger')
    return
  }
  toast.show('Siparişin alındı. Teşekkürler!')
  await navigateTo(`/siparis/${id}`, { replace: true })
}
</script>

<template>
  <div class="page-container py-6">
    <CheckoutSteps
      :steps="CHECKOUT_STEPS"
      :current="checkout.step.value"
      :completed="checkout.completed.value"
      @select="checkout.goTo"
    />

    <div v-if="!ui.userDataReady" class="py-16 text-center"><BaseSpinner /></div>

    <div v-else class="mt-6 grid items-start gap-8 lg:grid-cols-[1fr_24rem]">
      <section aria-labelledby="checkout-heading">
        <h1 id="checkout-heading" ref="heading" tabindex="-1" class="mb-5 text-3xl outline-none">
          {{ headings[checkout.step.value] }}
        </h1>

        <div v-if="checkout.step.value === 'address'" class="space-y-5">
          <BaseSkeleton v-if="addressesLoading" class="h-32 w-full" />
          <fieldset v-else-if="saved.addresses.value.length" class="space-y-3">
            <legend class="mb-3 font-bold">Kayıtlı adreslerin</legend>
            <BaseRadio
              v-for="item in saved.addresses.value"
              :key="item.id"
              v-model="addressChoice"
              name="address"
              :value="item.id"
            >
              <span class="block font-bold">{{ item.title }}</span>
              <span class="text-sm text-muted">
                {{ item.fullName }} · {{ item.line }}, {{ item.district }} / {{ item.city }}
              </span>
            </BaseRadio>
            <BaseRadio v-model="addressChoice" name="address" value="new">
              <span class="font-bold">Yeni adres gir</span>
            </BaseRadio>
          </fieldset>

          <BaseButton v-if="!addressesLoading && addressChoice !== 'new'" @click="useSavedAddress">
            Kargo seçimine geç
          </BaseButton>
          <AddressForm
            v-else-if="!addressesLoading"
            :initial="checkout.address.value"
            submit-label="Kargo seçimine geç"
            @submit="useNewAddress"
          >
            <template #actions>
              <BaseCheckbox v-model="rememberAddress">Adreslerime kaydet</BaseCheckbox>
            </template>
          </AddressForm>
        </div>

        <div v-else-if="checkout.step.value === 'shipping'" class="space-y-5">
          <AddressCard v-if="checkout.address.value" :address="checkout.address.value">
            <template #actions>
              <button type="button" class="text-sm underline" @click="checkout.goTo('address')">
                Değiştir
              </button>
            </template>
          </AddressCard>
          <fieldset class="space-y-3">
            <legend class="mb-3 font-bold">Teslimat hızı</legend>
            <BaseRadio
              v-for="option in checkout.options.value"
              :key="option.method"
              v-model="checkout.shippingMethod.value"
              name="shipping"
              :value="option.method"
            >
              <span class="flex flex-wrap justify-between gap-2">
                <span>
                  <span class="block font-bold">{{ option.label }}</span>
                  <span class="text-sm text-muted">{{ option.description }}</span>
                </span>
                <span class="font-bold">
                  {{ option.fee === 0 ? 'Ücretsiz' : formatPrice(option.fee) }}
                </span>
              </span>
            </BaseRadio>
          </fieldset>
          <BaseButton @click="checkout.confirmShipping">Ödemeye geç</BaseButton>
        </div>

        <div v-else class="space-y-5">
          <FormAlert v-if="checkout.error.value">{{ checkout.error.value }}</FormAlert>
          <PaymentForm
            :amount="checkout.totals.value.total"
            :loading="checkout.placing.value"
            @submit="pay"
          />
        </div>
      </section>

      <OrderSummary
        class="lg:sticky lg:top-4"
        :items="cart.items"
        :totals="checkout.totals.value"
      />
    </div>
  </div>
</template>
