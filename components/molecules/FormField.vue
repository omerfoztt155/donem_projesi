<script setup lang="ts">
const model = defineModel<string>({ default: '' })

const {
  type = 'text',
  error = '',
  hint = '',
  disabled = false,
} = defineProps<{
  label: string
  /** textarea: çok satırlı alan */
  type?: 'text' | 'email' | 'password' | 'textarea'
  /** Boş değilse alan hatalı gösterilir ve mesaj ekran okuyucuya bağlanır */
  error?: string
  hint?: string
  disabled?: boolean
}>()

defineOptions({ inheritAttrs: false })

const id = useId()
const messageId = `${id}-message`
const message = computed(() => error || hint)
</script>

<template>
  <div>
    <label :for="id" class="mb-1 block font-bold">{{ label }}</label>
    <!-- autocomplete, required gibi öznitelikler doğrudan input'a geçer -->
    <BaseTextarea
      v-if="type === 'textarea'"
      :id="id"
      v-model="model"
      v-bind="$attrs"
      :invalid="Boolean(error)"
      :disabled="disabled"
      :aria-describedby="message ? messageId : undefined"
    />
    <BaseInput
      v-else
      :id="id"
      v-model="model"
      v-bind="$attrs"
      :type="type"
      :invalid="Boolean(error)"
      :disabled="disabled"
      :aria-describedby="message ? messageId : undefined"
    />
    <p
      v-if="message"
      :id="messageId"
      class="mt-1 text-sm"
      :class="error ? 'text-danger' : 'text-muted'"
    >
      {{ message }}
    </p>
  </div>
</template>
