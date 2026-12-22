<script setup lang="ts">
const { amount, loading = false } = defineProps<{
  /** Butonda yazan ödenecek tutar */
  amount: number
  loading?: boolean
}>()

/** Kart bilgisi dışarı verilmez; bileşen yalnızca "doğrulandı" haberini yollar. */
const emit = defineEmits<{ submit: [] }>()

const form = reactive({ holder: '', number: '', expiry: '', cvc: '', terms: false })
const submitted = ref(false)

const errors = computed(() => ({
  holder: displayNameError(form.holder),
  number: cardNumberError(form.number),
  expiry: expiryError(form.expiry),
  cvc: cvcError(form.cvc),
  terms: termsError(form.terms),
}))
const visible = computed(() =>
  submitted.value ? errors.value : { holder: '', number: '', expiry: '', cvc: '', terms: '' },
)

const termsId = useId()

function submit() {
  submitted.value = true
  if (Object.values(errors.value).some(Boolean)) return
  emit('submit')
}
</script>

<template>
  <form class="space-y-4" novalidate @submit.prevent="submit">
    <p class="flex items-start gap-2 bg-mist p-3 text-sm">
      <BaseIcon name="lock" class="size-5 text-ink" />
      Bu bir ders projesidir: ödeme yalnızca canlandırılır, ücret alınmaz ve kart bilgin hiçbir yere
      kaydedilmez. Deneme için 4242 4242 4242 4242 numarasını kullanabilirsin.
    </p>
    <FormField
      v-model="form.holder"
      label="Kart üzerindeki ad"
      autocomplete="cc-name"
      required
      :error="visible.holder"
    />
    <FormField
      :model-value="form.number"
      label="Kart numarası"
      autocomplete="cc-number"
      inputmode="numeric"
      placeholder="0000 0000 0000 0000"
      maxlength="19"
      required
      :error="visible.number"
      @update:model-value="form.number = formatCardNumber($event)"
    />
    <div class="grid grid-cols-2 gap-4">
      <FormField
        :model-value="form.expiry"
        label="Son kullanma"
        autocomplete="cc-exp"
        inputmode="numeric"
        placeholder="AA/YY"
        maxlength="5"
        required
        :error="visible.expiry"
        @update:model-value="form.expiry = formatExpiry($event)"
      />
      <FormField
        v-model="form.cvc"
        label="Güvenlik kodu"
        autocomplete="cc-csc"
        inputmode="numeric"
        maxlength="3"
        required
        :error="visible.cvc"
      />
    </div>
    <div>
      <BaseCheckbox
        v-model="form.terms"
        :aria-invalid="visible.terms ? true : undefined"
        :aria-describedby="visible.terms ? termsId : undefined"
      >
        <span>
          <NuxtLink to="/kullanim-kosullari" target="_blank" class="underline">Kullanım</NuxtLink>
          ve
          <NuxtLink to="/iade-kosullari" target="_blank" class="underline"
            >iade koşullarını</NuxtLink
          >
          okudum, onaylıyorum.
        </span>
      </BaseCheckbox>
      <p v-if="visible.terms" :id="termsId" class="mt-1 text-sm text-danger">{{ visible.terms }}</p>
    </div>
    <BaseButton type="submit" variant="accent" block :loading="loading">
      {{ formatPrice(amount) }} öde
    </BaseButton>
  </form>
</template>
