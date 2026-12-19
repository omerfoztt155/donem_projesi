<script setup lang="ts">
import type { ButtonVariant } from '~/types/ui'

const {
  variant = 'primary',
  type = 'button',
  to = undefined,
  loading = false,
  disabled = false,
  block = false,
} = defineProps<{
  variant?: ButtonVariant
  type?: 'button' | 'submit'
  /** Verilirse buton yerine bağlantı oluşturulur */
  to?: string
  loading?: boolean
  disabled?: boolean
  block?: boolean
}>()

const NuxtLink = resolveComponent('NuxtLink')

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-surface group-[:not(:disabled):hover]:bg-primary-dark',
  accent: 'bg-accent text-on-accent group-[:not(:disabled):hover]:bg-accent-dark',
  secondary:
    'bg-mist text-ink group-[:not(:disabled):hover]:bg-ink group-[:not(:disabled):hover]:text-surface',
}

const elementProps = computed(() =>
  to ? { to } : { type, disabled: disabled || loading, 'aria-busy': loading },
)
</script>

<template>
  <component
    :is="to ? NuxtLink : 'button'"
    v-bind="elementProps"
    class="group disabled:cursor-not-allowed disabled:opacity-50"
    :class="block ? 'block w-full' : 'inline-block'"
  >
    <span
      class="hex-wide flex min-h-11 items-center justify-center gap-2 px-4 py-2 text-center font-display sm:px-7 font-bold transition-colors"
      :class="variantClasses[variant]"
    >
      <span
        v-if="loading"
        class="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
      />
      <slot />
    </span>
  </component>
</template>
