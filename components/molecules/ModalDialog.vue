<script setup lang="ts">
const { open, title } = defineProps<{ open: boolean; title: string }>()
const emit = defineEmits<{ close: [] }>()

const dialog = useTemplateRef<HTMLDialogElement>('dialog')

// showModal(): odak pencerede kalır, Esc kapatır, arka plan etkileşime kapanır.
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
    class="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto bg-surface p-0 text-ink backdrop:bg-ink/60"
    @cancel.prevent="emit('close')"
    @click.self="emit('close')"
  >
    <header class="flex items-center justify-between border-b-2 border-primary px-5 py-3">
      <h2 class="text-xl">{{ title }}</h2>
      <button type="button" class="-mr-2 p-2" aria-label="Kapat" @click="emit('close')">
        <BaseIcon name="close" />
      </button>
    </header>
    <div class="p-5">
      <slot />
    </div>
  </dialog>
</template>
