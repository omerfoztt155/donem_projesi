<script setup lang="ts">
const { toasts, dismiss } = useToast()
</script>

<template>
  <!-- aria-live: yeni bildirim ekran okuyucuya okunur, odak yerinden oynamaz. -->
  <div
    aria-live="polite"
    class="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col items-end gap-2 sm:left-auto"
  >
    <div
      v-for="toast in toasts"
      :key="toast.id"
      :role="toast.tone === 'danger' ? 'alert' : 'status'"
      class="pointer-events-auto flex w-full max-w-sm items-start gap-3 border-l-4 bg-ink p-4 text-surface shadow-lg"
      :class="toast.tone === 'danger' ? 'border-danger' : 'border-surface'"
    >
      <BaseIcon v-if="toast.tone === 'success'" name="check" class="mt-0.5 size-5" />
      <p class="grow">{{ toast.message }}</p>
      <button
        type="button"
        class="-m-1 p-1 focus-visible:outline-surface"
        aria-label="Bildirimi kapat"
        @click="dismiss(toast.id)"
      >
        <BaseIcon name="close" class="size-5" />
      </button>
    </div>
  </div>
</template>
