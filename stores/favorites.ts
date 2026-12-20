export const useFavoritesStore = defineStore('favorites', () => {
  const slugs = ref<string[]>([])

  const count = computed(() => slugs.value.length)

  function toggle(slug: string) {
    slugs.value = slugs.value.includes(slug)
      ? slugs.value.filter((item) => item !== slug)
      : [...slugs.value, slug]
  }

  return { slugs, count, toggle }
})
