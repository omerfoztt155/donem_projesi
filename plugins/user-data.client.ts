import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import type { CartDocument, FavoritesDocument } from '~/types/user'

/**
 * Giriş yapmış kullanıcının sepeti ve favorileri Firestore'da durur.
 * - Girişte misafir sepeti hesaptaki sepetle birleştirilir ve geri yazılır.
 * - Oturum açıkken her değişiklik Firestore'a yazılır.
 * - Çıkışta sepet ve favoriler bu cihazdan temizlenir; tekrar girişte Firestore'dan gelir.
 * Eklenti sırası dosya adına göredir: firebase ve persist-stores bundan önce çalışır.
 */
export default defineNuxtPlugin(() => {
  const firebase = useNuxtApp().$firebase
  if (!firebase) return

  const auth = useAuthStore()
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  const ui = useUiStore()

  let activeUid: string | null = null
  let stopWriting: (() => void) | null = null

  async function load(uid: string) {
    const cartRef = doc(firebase!.db, 'carts', uid)
    const favoritesRef = doc(firebase!.db, 'favorites', uid)
    auth.syncing = true
    auth.syncError = null
    try {
      const [savedCart, savedFavorites] = await Promise.all([getDoc(cartRef), getDoc(favoritesRef)])
      // Bu sırada çıkış yapıldıysa sonuç başka bir oturuma yazılmaz.
      if (activeUid !== uid) return

      cart.items = mergeCartItems(cart.items, readCartItems(savedCart.data()))
      favorites.slugs = mergeFavorites(favorites.slugs, readFavoriteSlugs(savedFavorites.data()))

      const saveCart = () =>
        setDoc(cartRef, {
          items: toPlain(cart.items),
          updatedAt: serverTimestamp(),
        } satisfies CartDocument)
      const saveFavorites = () =>
        setDoc(favoritesRef, {
          slugs: toPlain(favorites.slugs),
          updatedAt: serverTimestamp(),
        } satisfies FavoritesDocument)

      await Promise.all([saveCart(), saveFavorites()])
      const onFailure = () => (auth.syncError = 'Değişiklik hesabına kaydedilemedi.')
      const stopCart = watch(
        () => cart.items,
        () => void saveCart().catch(onFailure),
        { deep: true },
      )
      const stopFavorites = watch(
        () => favorites.slugs,
        () => void saveFavorites().catch(onFailure),
        { deep: true },
      )
      stopWriting = () => {
        stopCart()
        stopFavorites()
      }
    } catch (caught) {
      auth.syncError = `Sepetin hesabınla eşitlenemedi. ${authErrorMessage(caught)}`
    } finally {
      if (activeUid === uid) auth.syncing = false
    }
  }

  watch(
    () => [auth.user?.id ?? null, ui.storageReady] as const,
    ([uid, storageReady]) => {
      // Misafir sepeti localStorage'dan okunmadan birleştirme yapılmaz.
      if (!storageReady || uid === activeUid) return

      stopWriting?.()
      stopWriting = null
      const previous = activeUid
      activeUid = uid

      if (uid) void load(uid)
      else if (previous) {
        // Çıkış: bir sonraki kişi bu cihazda önceki sepeti görmesin.
        cart.clear()
        favorites.clear()
        auth.syncing = false
      }
    },
    { immediate: true },
  )
})
