<script setup lang="ts">
const {
  open,
  title,
  side = 'right',
} = defineProps<{ open: boolean; title: string; side?: 'left' | 'right' }>()

const emit = defineEmits<{ close: [] }>()

const dialog = useTemplateRef<HTMLDialogElement>('dialog')

// showModal() odağı panelde tutar, Esc ile kapatır ve arka planı etkileşime kapatır.
function sync() {
  if (open && !dialog.value?.open) dialog.value?.showModal()
  if (!open) dialog.value?.close()
}

onMounted(sync)
watch(() => open, sync, { flush: 'post' })
</script>

<template>
  <dialog
    ref="dialog"
    :aria-label="title"
    class="m-0 h-dvh max-h-none w-full max-w-md bg-surface text-ink backdrop:bg-ink/60"
    :class="side === 'right' ? 'ml-auto' : 'mr-auto'"
    @cancel.prevent="emit('close')"
    @click.self="emit('close')"
  >
    <div class="flex h-full flex-col">
      <header class="flex items-center justify-between border-b-2 border-primary px-4 py-3">
        <h2 class="text-xl">{{ title }}</h2>
        <button type="button" class="-mr-2 p-2" aria-label="Kapat" @click="emit('close')">
          <BaseIcon name="close" />
        </button>
      </header>
      <div class="grow overflow-y-auto px-4">
        <slot />
      </div>
      <footer v-if="$slots.footer" class="border-t-2 border-primary p-4">
        <slot name="footer" />
      </footer>
    </div>
  </dialog>
</template>
