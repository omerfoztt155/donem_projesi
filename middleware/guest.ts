/** Giriş, kayıt ve şifre sıfırlama: zaten giriş yapmış kullanıcıya gösterilmez. */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.whenReady()
  if (auth.isLoggedIn) return navigateTo(safeRedirect(to.query.redirect))
})
