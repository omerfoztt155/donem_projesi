<script setup lang="ts">
const auth = useAuthStore()
const email = ref('')
const submitted = ref(false)
/** Gönderilen adres; doluysa form yerine onay mesajı görünür */
const sentTo = ref('')

const error = computed(() => (submitted.value ? emailError(email.value) : ''))

onMounted(auth.clearError)

async function submit() {
  submitted.value = true
  if (emailError(email.value)) return
  if (await auth.resetPassword(email.value)) sentTo.value = email.value.trim()
}
</script>

<template>
  <FormAlert v-if="sentTo" tone="success">
    <strong>{{ sentTo }}</strong> adresi kayıtlıysa şifre sıfırlama bağlantısı gönderildi. Gelen
    kutunu ve gereksiz klasörünü kontrol et.
  </FormAlert>
  <form v-else class="space-y-4" novalidate @submit.prevent="submit">
    <FormAlert v-if="auth.error">{{ auth.error }}</FormAlert>
    <FormField
      v-model="email"
      label="E-posta"
      type="email"
      autocomplete="email"
      required
      :error="error"
    />
    <BaseButton type="submit" block :loading="auth.loading">Bağlantı gönder</BaseButton>
  </form>
</template>
