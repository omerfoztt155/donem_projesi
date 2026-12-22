<script setup lang="ts">
import type { ContactSubject } from '~/types/content'

const auth = useAuthStore()

const subjects: { value: ContactSubject | ''; label: string }[] = [
  { value: '', label: 'Konu seç' },
  { value: 'order', label: 'Siparişim' },
  { value: 'return', label: 'İade ve değişim' },
  { value: 'product', label: 'Ürün ve beden' },
  { value: 'account', label: 'Hesabım' },
  { value: 'other', label: 'Diğer' },
]

const form = reactive({ name: '', email: '', subject: '' as ContactSubject | '', message: '' })
const submitted = ref(false)
const sending = ref(false)
/** Gönderilen mesajın sahibinin adı; doluysa onay mesajı görünür */
const sentBy = ref('')
const subjectId = useId()

const errors = computed(() => ({
  name: displayNameError(form.name),
  email: emailError(form.email),
  subject: choiceError(form.subject, 'Bir konu'),
  message: messageError(form.message),
}))
const visible = computed(() =>
  submitted.value ? errors.value : { name: '', email: '', subject: '', message: '' },
)

// Giriş yapmışsa ad ve e-posta doldurulur. Sayfa statik üretildiği için hidrasyondan sonra yapılır.
onMounted(() =>
  watch(
    () => auth.user,
    (user) => {
      if (!user) return
      form.name ||= user.displayName
      form.email ||= user.email
    },
    { immediate: true },
  ),
)

async function submit() {
  submitted.value = true
  if (Object.values(errors.value).some(Boolean)) return
  sending.value = true
  // Ders projesi: mesaj bir sunucuya gönderilmez, gönderim yalnızca canlandırılır.
  await new Promise((resolve) => setTimeout(resolve, 600))
  sending.value = false
  sentBy.value = form.name.trim()
  Object.assign(form, { subject: '', message: '' })
  submitted.value = false
}
</script>

<template>
  <div class="space-y-4">
    <FormAlert v-if="sentBy" tone="success">
      Teşekkürler {{ sentBy }}, mesajın alındı. Bu bir ders projesi olduğu için mesaj gerçekte bir
      yere gönderilmez.
    </FormAlert>
    <form class="space-y-4" novalidate @submit.prevent="submit">
      <div class="grid gap-4 sm:grid-cols-2">
        <FormField
          v-model="form.name"
          label="Ad soyad"
          autocomplete="name"
          required
          :maxlength="NAME_MAX_LENGTH"
          :error="visible.name"
        />
        <FormField
          v-model="form.email"
          label="E-posta"
          type="email"
          autocomplete="email"
          required
          :error="visible.email"
        />
      </div>
      <div>
        <label :for="subjectId" class="mb-1 block font-bold">Konu</label>
        <BaseSelect
          :id="subjectId"
          v-model="form.subject"
          :options="subjects"
          class="w-full"
          :class="{ 'border-danger!': visible.subject }"
          :aria-invalid="visible.subject ? true : undefined"
          :aria-describedby="visible.subject ? `${subjectId}-message` : undefined"
        />
        <p v-if="visible.subject" :id="`${subjectId}-message`" class="mt-1 text-sm text-danger">
          {{ visible.subject }}
        </p>
      </div>
      <FormField
        v-model="form.message"
        label="Mesajın"
        type="textarea"
        required
        :rows="6"
        :maxlength="MESSAGE_MAX_LENGTH"
        :hint="`En az ${MESSAGE_MIN_LENGTH} karakter.`"
        :error="visible.message"
      />
      <BaseButton type="submit" :loading="sending">Gönder</BaseButton>
    </form>
  </div>
</template>
