<script setup lang="ts">
const auth = useAuthStore()
const toast = useToast()

const name = ref(auth.user?.displayName ?? '')
const submitted = ref(false)
const error = computed(() => (submitted.value ? displayNameError(name.value) : ''))
const unchanged = computed(() => name.value.trim() === (auth.user?.displayName ?? ''))

onMounted(auth.clearError)

async function submit() {
  submitted.value = true
  if (displayNameError(name.value) || unchanged.value) return
  if (await auth.updateDisplayName(name.value)) {
    submitted.value = false
    toast.show('Adın güncellendi.')
  }
}
</script>

<template>
  <form class="space-y-4" novalidate @submit.prevent="submit">
    <FormAlert v-if="auth.error">{{ auth.error }}</FormAlert>
    <div class="grid gap-4 sm:grid-cols-2">
      <FormField
        v-model="name"
        label="Ad soyad"
        autocomplete="name"
        required
        :maxlength="NAME_MAX_LENGTH"
        :error="error"
      />
      <FormField
        :model-value="auth.user?.email ?? ''"
        label="E-posta"
        type="email"
        hint="E-posta adresi değiştirilemez."
        disabled
      />
    </div>
    <BaseButton type="submit" :loading="auth.loading" :disabled="unchanged">Kaydet</BaseButton>
  </form>
</template>
