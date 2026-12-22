<script setup lang="ts">
const { open = false } = defineProps<{ title: string; open?: boolean }>()
</script>

<template>
  <!-- details/summary: klavye ve ekran okuyucu desteği tarayıcıdan gelir, JavaScript gerekmez -->
  <details :open="open" class="group border-b-2 border-mist">
    <summary
      class="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold"
    >
      <span>{{ title }}</span>
      <BaseIcon
        name="chevron-down"
        class="size-5 shrink-0 text-ink transition-transform group-open:rotate-180"
      />
    </summary>
    <div class="pb-4 text-ink">
      <slot />
    </div>
  </details>
</template>
