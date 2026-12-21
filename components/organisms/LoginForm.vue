<script setup lang="ts">
const emit = defineEmits<{ success: [] }>()

const auth = useAuthStore()
const email = ref('')
const password = ref('')
/** Hatalar ilk gönderimden sonra gösterilir; kullanıcı yazarken baştan kızarmaz */
const submitted = ref(false)

const errors = computed(() => ({
  email: emailError(email.value),
  password: requiredPasswordError(password.value),
}))
const visibleErrors = computed(() => (submitted.value ? errors.value : { email: '', password: '' }))

onMounted(auth.clearError)

async function submit() {
  submitted.value = true
  if (Object.values(errors.value).some(Boolean)) return
  if (await auth.login(email.value, password.value)) emit('success')
}
</script>

<template>
  <form class="space-y-4" novalidate @submit.prevent="submit">
    <FormAlert v-if="auth.error">{{ auth.error }}</FormAlert>
    <FormField
      v-model="email"
      label="E-posta"
      type="email"
      autocomplete="email"
      required
      :error="visibleErrors.email"
    />
    <FormField
      v-model="password"
      label="Şifre"
      type="password"
      autocomplete="current-password"
      required
      :error="visibleErrors.password"
    />
    <p class="text-right text-sm">
      <NuxtLink to="/sifremi-unuttum" class="underline">Şifremi unuttum</NuxtLink>
    </p>
    <BaseButton type="submit" block :loading="auth.loading">Giriş yap</BaseButton>
  </form>
</template>
