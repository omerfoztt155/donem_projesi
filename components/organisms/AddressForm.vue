<script setup lang="ts">
import type { Address } from '~/types/order'

const {
  initial = null,
  submitLabel = 'Kaydet',
  loading = false,
} = defineProps<{
  /** Düzenlenen adres; boşsa form boş açılır */
  initial?: Address | null
  submitLabel?: string
  loading?: boolean
}>()

const emit = defineEmits<{ submit: [address: Address]; cancel: [] }>()

const empty: Address = {
  title: 'Ev',
  fullName: '',
  phone: '',
  city: '',
  district: '',
  line: '',
  postalCode: '',
}
const form = reactive<Address>({ ...empty, ...initial })
const submitted = ref(false)

const errors = computed<Record<keyof Address, string>>(() => ({
  title: requiredTextError(form.title, 'Adres adı', 20),
  fullName: displayNameError(form.fullName),
  phone: phoneError(form.phone),
  city: requiredTextError(form.city, 'İl'),
  district: requiredTextError(form.district, 'İlçe'),
  line: addressLineError(form.line),
  postalCode: postalCodeError(form.postalCode),
}))
const visible = computed(() =>
  submitted.value
    ? errors.value
    : { title: '', fullName: '', phone: '', city: '', district: '', line: '', postalCode: '' },
)

function submit() {
  submitted.value = true
  if (Object.values(errors.value).some(Boolean)) return
  emit('submit', {
    title: form.title.trim(),
    fullName: form.fullName.trim(),
    phone: normalizePhone(form.phone),
    city: form.city.trim(),
    district: form.district.trim(),
    line: form.line.trim(),
    postalCode: form.postalCode.trim(),
  })
}
</script>

<template>
  <form class="space-y-4" novalidate @submit.prevent="submit">
    <div class="grid gap-4 sm:grid-cols-2">
      <FormField
        v-model="form.title"
        label="Adres adı"
        hint="Örn. Ev, İş"
        required
        maxlength="20"
        :error="visible.title"
      />
      <FormField
        v-model="form.fullName"
        label="Ad soyad"
        autocomplete="name"
        required
        :maxlength="NAME_MAX_LENGTH"
        :error="visible.fullName"
      />
      <FormField
        v-model="form.phone"
        label="Cep telefonu"
        autocomplete="tel"
        inputmode="tel"
        placeholder="05xx xxx xx xx"
        required
        :error="visible.phone"
      />
      <FormField
        v-model="form.postalCode"
        label="Posta kodu"
        autocomplete="postal-code"
        inputmode="numeric"
        maxlength="5"
        required
        :error="visible.postalCode"
      />
      <FormField
        v-model="form.city"
        label="İl"
        autocomplete="address-level1"
        required
        :error="visible.city"
      />
      <FormField
        v-model="form.district"
        label="İlçe"
        autocomplete="address-level2"
        required
        :error="visible.district"
      />
    </div>
    <FormField
      v-model="form.line"
      label="Açık adres"
      type="textarea"
      autocomplete="street-address"
      :rows="3"
      maxlength="200"
      required
      :error="visible.line"
    />
    <div class="flex flex-wrap gap-3">
      <BaseButton type="submit" :loading="loading">{{ submitLabel }}</BaseButton>
      <slot name="actions" />
    </div>
  </form>
</template>
