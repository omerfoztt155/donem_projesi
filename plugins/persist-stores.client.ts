/** Bir ref'i localStorage ile eşler. Depo kapalıysa veya doluysa uygulama kayıtsız çalışır. */
function persistList<T>(key: string, list: Ref<T[]>, isValid: (value: unknown) => value is T) {
  function restore() {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
      list.value = Array.isArray(stored) ? stored.filter(isValid) : []
    } catch {
      list.value = []
    }
  }

  restore()

  watch(
    list,
    (value) => {
      try {
        localStorage.setItem(key, JSON.stringify(value))
      } catch {
        // Kayıt yapılamadı; liste bu sekmede kullanılmaya devam eder.
      }
    },
    { deep: true },
  )

  // Başka bir sekmede yapılan değişikliği bu sekmeye de yansıtır.
  window.addEventListener('storage', (event) => {
    if (event.key === key || event.key === null) restore()
  })
}

export default defineNuxtPlugin((nuxtApp) => {
  const ui = useUiStore()
  const { items } = storeToRefs(useCartStore())
  const { slugs } = storeToRefs(useFavoritesStore())

  // Sunucu sepeti bilmez ve boş çizer. Erken okunursa hidrasyon uyuşmazlığı oluşur;
  // bu yüzden sayfa tarayıcıda hazır olana kadar beklenir.
  nuxtApp.hooks.hookOnce('app:suspense:resolve', () => {
    // Görsel adresleri değiştiği için anahtar yenilendi; eski sepet kaydı okunmaz.
    persistList('koyverse:cart-v2', items, isCartItem)
    persistList('koyverse:favorites', slugs, (value): value is string => typeof value === 'string')
    ui.storageReady = true
  })
})
