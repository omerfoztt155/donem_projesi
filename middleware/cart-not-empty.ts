/**
 * Ödeme: sepet boşsa sepet sayfasına döner. Sepet tarayıcıda okunduktan sonra karar
 * verilebilir; ilk açılışta henüz okunmadıysa kararı sayfa verir (bkz. pages/odeme.vue).
 */
export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return
  const ui = useUiStore()
  const cart = useCartStore()
  if (ui.userDataReady && cart.items.length === 0) return navigateTo('/sepet')
})
