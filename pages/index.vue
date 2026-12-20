<script setup lang="ts">
useSeoMeta({
  title: 'Ayakkabı ve Çorap',
  description: 'Koyverse ile yeni sezon ayakkabılarını ve çoraplarını keşfet.',
  ogTitle: 'Koyverse',
  ogDescription: 'Yeni sezon ayakkabılar ve çoraplar.',
  ogType: 'website',
})

const api = useApi()
const { data, error, refresh } = await useAsyncData('home', () => api.getHome(), { lazy: true })
const home = computed(() => data.value?.data)
</script>

<template>
  <div v-if="home">
    <ul class="flex justify-center gap-10 bg-ink px-4 py-2.5 text-center text-sm text-surface">
      <li
        v-for="(announcement, index) in home.announcements"
        :key="announcement.id"
        :class="{ 'hidden md:block': index > 0 }"
      >
        {{ announcement.text }}
      </li>
    </ul>

    <HeroCarousel :banners="home.banners" />

    <div class="page-container space-y-16 pt-12">
      <section>
        <h2 class="mb-5 text-2xl md:text-3xl">Kategoriler</h2>
        <div class="grid grid-cols-2 gap-5 md:grid-cols-4">
          <CategoryTile
            v-for="tile in home.tiles"
            :key="tile.id"
            :title="tile.title"
            :to="tile.link"
            :image="tile.image"
          />
        </div>
      </section>

      <ProductShelf
        v-for="collection in home.featuredCollections"
        :key="collection.slug"
        :title="collection.title"
        :description="collection.description"
        :link="collection.link"
        :products="collection.products.slice(0, 4)"
      />
    </div>
  </div>

  <div v-else class="page-container py-16 text-center">
    <LoadError v-if="error" :message="error.message" @action="refresh()" />
    <BaseSpinner v-else />
  </div>
</template>
