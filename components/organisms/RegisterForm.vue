<script setup lang="ts">
const emit = defineEmits<{ success: [] }>()

const auth = useAuthStore()
const form = reactive({ displayName: '', email: '', password: '', confirm: '' })
const submitted = ref(false)

const errors = computed(() => ({
  displayName: displayNameError(form.displayName),
  email: emailError(form.email),
  password: newPasswordError(form.password),
  confirm: confirmPasswordError(form.password, form.confirm),
}))
const visibleErrors = computed(() =>
  submitted.value ? errors.value : { displayName: '', email: '', password: '', confirm: '' },
)

onMounted(auth.clearError)

async function submit() {
  submitted.value = true
  if (Object.values(errors.value).some(Boolean)) return
  const ok = await auth.register({
    displayName: form.displayName,
    email: form.email,
    password: form.password,
  })
  if (ok) emit('success')
}
</script>

<template>
  <form class="space-y-4" novalidate @submit.prevent="submit">
    <FormAlert v-if="auth.error">{{ auth.error }}</FormAlert>
    <FormField
      v-model="form.displayName"
      label="Ad soyad"
      autocomplete="name"
      required
      :maxlength="NAME_MAX_LENGTH"
      :error="visibleErrors.displayName"
    />
    <FormField
      v-model="form.email"
      label="E-posta"
      type="email"
      autocomplete="email"
      required
      :error="visibleErrors.email"
    />
    <FormField
      v-model="form.password"
      label="Şifre"
      type="password"
      autocomplete="new-password"
      required
      :hint="`En az ${PASSWORD_MIN_LENGTH} karakter; harf ve rakam içermeli.`"
      :error="visibleErrors.password"
    />
    <FormField
      v-model="form.confirm"
      label="Şifre tekrar"
      type="password"
      autocomplete="new-password"
      required
      :error="visibleErrors.confirm"
    />
    <BaseButton type="submit" block :loading="auth.loading">Kayıt ol</BaseButton>
  </form>
</template>
