/**
 * Misafirin sepeti ve favorileri localStorage'da durur. Giriş yapılınca kaynak
 * Firestore olur (bkz. user-data.client.ts); misafir kaydı silinir ki tekrar birleşmesin.
 */
function persistList<T>(
  key: string,
  list: Ref<T[]>,
  isValid: (value: unknown) => value is T,
  isGuest: () => boolean,
) {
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
      if (!isGuest()) return
      try {
        localStorage.setItem(key, JSON.stringify(value))
      } catch {
        // Kayıt yapılamadı; liste bu sekmede kullanılmaya devam eder.
      }
    },
    { deep: true },
  )

  // Başka bir sekmede yapılan değişikliği bu sekmeye de yansıtır. Oturum açıkken
  // yansıtılmaz: yoksa başka sekmedeki çıkış, buradaki hesabın sepetini silebilirdi.
  window.addEventListener('storage', (event) => {
    if (isGuest() && (event.key === key || event.key === null)) restore()
  })

  return () => localStorage.removeItem(key)
}

export default defineNuxtPlugin((nuxtApp) => {
  const ui = useUiStore()
  const auth = useAuthStore()
  const { items } = storeToRefs(useCartStore())
  const { slugs } = storeToRefs(useFavoritesStore())
  const isGuest = () => !auth.isLoggedIn

  // Sunucu sepeti bilmez ve boş çizer. Erken okunursa hidrasyon uyuşmazlığı oluşur;
  // bu yüzden sayfa tarayıcıda hazır olana kadar beklenir.
  nuxtApp.hooks.hookOnce('app:suspense:resolve', () => {
    // Görsel adresleri değiştiği için anahtar yenilendi; eski sepet kaydı okunmaz.
    const forgetCart = persistList('koyverse:cart-v2', items, isCartItem, isGuest)
    const forgetFavorites = persistList(
      'koyverse:favorites',
      slugs,
      (value): value is string => typeof value === 'string',
      isGuest,
    )
    ui.storageReady = true

    // Misafir listesi store'a okundu; girişte birleştirilecek, burada tutulmaz.
    watch(
      () => auth.user?.id,
      (uid) => {
        if (!uid) return
        forgetCart()
        forgetFavorites()
      },
      { immediate: true },
    )
  })
})
