<script setup lang="ts">
import type { Banner } from '~/types/home'

const { banners } = defineProps<{ banners: Banner[] }>()

// Kendiliğinden dönmez: hareket eden içerik okumayı zorlaştırır, kontrol kullanıcıda kalır.
const index = ref(0)

function move(step: number) {
  index.value = (index.value + step + banners.length) % banners.length
}
</script>

<template>
  <section aria-label="Kampanyalar" class="relative">
    <article
      v-for="(banner, bannerIndex) in banners"
      v-show="bannerIndex === index"
      :key="banner.id"
      class="grid md:min-h-108 md:grid-cols-2"
      :class="banner.theme === 'dark' ? 'bg-primary text-surface' : 'bg-mist text-ink'"
    >
      <div class="flex flex-col items-start justify-center px-4 pt-10 pb-6 md:px-12 md:py-14">
        <component :is="bannerIndex === 0 ? 'h1' : 'h2'" class="text-4xl leading-tight lg:text-6xl">
          {{ banner.title }}
        </component>
        <p class="mt-3 mb-7 text-lg">{{ banner.subtitle }}</p>
        <BaseButton :to="banner.link" variant="accent">{{ banner.ctaLabel }}</BaseButton>
      </div>
      <img
        :src="banner.image.src"
        :alt="banner.image.alt"
        width="1280"
        height="860"
        :loading="bannerIndex === 0 ? 'eager' : 'lazy'"
        :fetchpriority="bannerIndex === 0 ? 'high' : undefined"
        class="h-60 w-full object-cover md:h-full"
        :class="{
          'md:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]': banner.theme === 'dark',
        }"
      />
    </article>

    <div v-if="banners.length > 1" class="absolute right-4 bottom-4 flex">
      <button
        type="button"
        class="bg-ink p-2.5 text-surface hover:bg-primary-dark"
        aria-label="Önceki kampanya"
        @click="move(-1)"
      >
        <BaseIcon name="chevron-left" />
      </button>
      <button
        type="button"
        class="bg-ink p-2.5 text-surface hover:bg-primary-dark"
        aria-label="Sonraki kampanya"
        @click="move(1)"
      >
        <BaseIcon name="chevron-right" />
      </button>
    </div>
  </section>
</template>
