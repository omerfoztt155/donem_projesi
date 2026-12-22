import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore'
import type { Order, OrderDocument } from '~/types/order'
import type { Result } from '~/types/result'

export type NewOrder = Omit<OrderDocument, 'userId' | 'status' | 'createdAt'>

/** Firestore'daki siparişler. Kural: kullanıcı yalnızca kendi siparişini okur ve oluşturur. */
export function useOrders() {
  const { $firebase } = useNuxtApp()
  const auth = useAuthStore()

  function services() {
    const uid = auth.user?.id
    return $firebase && uid ? { db: $firebase.db, uid } : null
  }

  async function create(order: NewOrder): Promise<Result<string>> {
    const ready = services()
    if (!ready) return { data: null, error: 'Sipariş vermek için giriş yapmalısın.' }
    try {
      // Kimlik önceden üretilir; onay sayfasına bu kimlikle gidilir.
      const ref = doc(collection(ready.db, 'orders'))
      const document: OrderDocument = {
        ...toPlain(order),
        userId: ready.uid,
        status: 'received',
        createdAt: serverTimestamp(),
      }
      await setDoc(ref, document)
      return { data: ref.id, error: null }
    } catch (caught) {
      return { data: null, error: `Sipariş oluşturulamadı. ${authErrorMessage(caught)}` }
    }
  }

  /** Bulunamayan veya başkasına ait sipariş için null döner; ikisi dışarıdan ayırt edilemez. */
  async function get(id: string): Promise<Result<Order | null>> {
    const ready = services()
    if (!ready) return { data: null, error: 'Siparişi görmek için giriş yapmalısın.' }
    try {
      const snapshot = await getDoc(doc(ready.db, 'orders', id))
      return {
        data: snapshot.exists() ? readOrder(snapshot.id, snapshot.data()) : null,
        error: null,
      }
    } catch (caught) {
      if (firebaseErrorCode(caught) === 'permission-denied') return { data: null, error: null }
      return { data: null, error: authErrorMessage(caught) }
    }
  }

  /** Kullanıcının siparişleri, yeniden eskiye. Kural, sorguda userId filtresi ister. */
  async function listMine(): Promise<Result<Order[]>> {
    const ready = services()
    if (!ready) return { data: null, error: 'Siparişlerini görmek için giriş yapmalısın.' }
    try {
      const snapshot = await getDocs(
        query(collection(ready.db, 'orders'), where('userId', '==', ready.uid)),
      )
      const list = snapshot.docs.flatMap((item) => readOrder(item.id, item.data()) ?? [])
      return { data: newestFirst(list), error: null }
    } catch (caught) {
      return { data: null, error: `Siparişler yüklenemedi. ${authErrorMessage(caught)}` }
    }
  }

  return { create, get, listMine }
}
