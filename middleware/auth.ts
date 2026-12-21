/** Hesap sayfaları: giriş yapmamış kullanıcı giriş sayfasına, sonra geldiği yere döner. */
export default defineNuxtRouteMiddleware(async (to) => {
  // Bu sayfalar CSR çalışır; oturum yalnızca tarayıcıda bilinir.
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.whenReady()
  if (!auth.isLoggedIn) return navigateTo({ path: '/giris', query: { redirect: to.fullPath } })
})
