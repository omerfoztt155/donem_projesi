<script setup lang="ts">
import type { CartItem } from '~/types/cart'

const { item } = defineProps<{ item: CartItem }>()

const emit = defineEmits<{ 'update-quantity': [quantity: number]; remove: [] }>()
</script>

<template>
  <article class="grid grid-cols-[5.5rem_1fr] gap-4 border-b-2 border-mist py-4">
    <div class="self-start border-2 border-primary bg-panel p-1">
      <BaseProductImage :src="item.image.src" :color="item.color.hex" />
    </div>
    <div class="flex flex-col gap-1.5">
      <div class="flex items-start justify-between gap-2">
        <NuxtLink
          :to="`/urun/${item.productSlug}`"
          class="leading-snug font-semibold hover:underline"
        >
          {{ item.name }}
        </NuxtLink>
        <button
          type="button"
          class="-m-2 p-2 text-muted hover:text-danger"
          :aria-label="`${item.name}: sepetten çıkar`"
          @click="emit('remove')"
        >
          <BaseIcon name="trash" class="size-5" />
        </button>
      </div>
      <p class="text-sm text-muted">{{ item.color.name }} / {{ item.size }}</p>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <QuantityStepper
          :model-value="item.quantity"
          :max="MAX_ITEM_QUANTITY"
          @update:model-value="emit('update-quantity', $event)"
        />
        <BasePrice :price="item.price" :sale-price="item.salePrice" />
      </div>
    </div>
  </article>
</template>
