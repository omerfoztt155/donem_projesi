import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore'
import type { Result } from '~/types/result'
import type { Review, ReviewDocument, ReviewInput } from '~/types/review'

/**
 * Ürün yorumları: reviews koleksiyonu. Herkes okuyabilir, yalnızca sahibi yazar ve siler.
 * Sıralama tarayıcıda yapılır; böylece Firestore'da ayrıca bileşik dizin gerekmez.
 */
export function useReviews() {
  const { $firebase } = useNuxtApp()
  const auth = useAuthStore()

  async function list(field: 'productSlug' | 'userId', value: string): Promise<Result<Review[]>> {
    if (!$firebase) return { data: null, error: 'Yorumlar şu an yüklenemiyor.' }
    try {
      const snapshot = await getDocs(
        query(collection($firebase.db, 'reviews'), where(field, '==', value), limit(100)),
      )
      const reviews = snapshot.docs.flatMap((item) => readReview(item.id, item.data()) ?? [])
      return { data: newestFirst(reviews), error: null }
    } catch (caught) {
      return { data: null, error: `Yorumlar yüklenemedi. ${authErrorMessage(caught)}` }
    }
  }

  function forProduct(productSlug: string) {
    return list('productSlug', productSlug)
  }

  function mine() {
    const uid = auth.user?.id
    if (!uid) return Promise.resolve<Result<Review[]>>({ data: null, error: 'Giriş yapmalısın.' })
    return list('userId', uid)
  }

  /** Yorum yoksa oluşturur, varsa yenisiyle değiştirir (aynı belge kimliği). */
  async function save(
    product: { slug: string; name: string },
    input: ReviewInput,
  ): Promise<Result<Review>> {
    const user = auth.user
    if (!$firebase || !user) return { data: null, error: 'Yorum yazmak için giriş yapmalısın.' }
    const id = reviewId(product.slug, user.id)
    const document: ReviewDocument = {
      productSlug: product.slug,
      productName: product.name,
      userId: user.id,
      displayName: user.displayName || 'Koyverse kullanıcısı',
      rating: input.rating,
      text: input.text.trim(),
      createdAt: serverTimestamp(),
    }
    try {
      await setDoc(doc($firebase.db, 'reviews', id), document)
      return { data: { ...document, id, createdAt: new Date() }, error: null }
    } catch (caught) {
      return { data: null, error: `Yorum kaydedilemedi. ${authErrorMessage(caught)}` }
    }
  }

  async function remove(id: string): Promise<Result<true>> {
    if (!$firebase) return { data: null, error: 'Yorum silinemedi.' }
    try {
      await deleteDoc(doc($firebase.db, 'reviews', id))
      return { data: true, error: null }
    } catch (caught) {
      return { data: null, error: `Yorum silinemedi. ${authErrorMessage(caught)}` }
    }
  }

  return { forProduct, mine, save, remove }
}
