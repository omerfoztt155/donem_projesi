import { addDoc, collection, deleteDoc, doc, getDocs, setDoc } from 'firebase/firestore'
import type { Address, SavedAddress } from '~/types/order'
import type { Result } from '~/types/result'

/** Kayıtlı adres sınırı; liste uzayıp ödeme adımını zorlaştırmasın */
export const MAX_ADDRESSES = 10

/**
 * Kayıtlı adresler: users/{uid}/addresses. Liste hesap sayfası ve ödeme adımı
 * arasında paylaşıldığı için useState ile tutulur.
 */
export function useAddresses() {
  const { $firebase } = useNuxtApp()
  const auth = useAuthStore()
  const addresses = useState<SavedAddress[]>('addresses', () => [])
  const loadedFor = useState<string | null>('addresses-owner', () => null)

  function target() {
    const uid = auth.user?.id
    return $firebase && uid ? collection($firebase.db, 'users', uid, 'addresses') : null
  }

  async function load(force = false): Promise<Result<SavedAddress[]>> {
    const ref = target()
    if (!ref) return { data: null, error: 'Adreslerini görmek için giriş yapmalısın.' }
    if (!force && loadedFor.value === auth.user?.id) return { data: addresses.value, error: null }
    try {
      const snapshot = await getDocs(ref)
      addresses.value = snapshot.docs.flatMap((item) => {
        const data: unknown = item.data()
        return isAddress(data) ? [{ ...data, id: item.id }] : []
      })
      loadedFor.value = auth.user?.id ?? null
      return { data: addresses.value, error: null }
    } catch (caught) {
      return { data: null, error: `Adresler yüklenemedi. ${authErrorMessage(caught)}` }
    }
  }

  /** id verilirse o adres güncellenir, verilmezse yeni adres eklenir. */
  async function save(address: Address, id?: string): Promise<Result<SavedAddress>> {
    const ref = target()
    if (!ref) return { data: null, error: 'Adres kaydetmek için giriş yapmalısın.' }
    if (!id && addresses.value.length >= MAX_ADDRESSES)
      return { data: null, error: `En fazla ${MAX_ADDRESSES} adres kaydedebilirsin.` }
    try {
      const plain = toPlain(address)
      let savedId = id
      if (savedId) await setDoc(doc(ref, savedId), plain)
      else savedId = (await addDoc(ref, plain)).id
      const saved = { ...plain, id: savedId }
      addresses.value = id
        ? addresses.value.map((item) => (item.id === id ? saved : item))
        : [...addresses.value, saved]
      return { data: saved, error: null }
    } catch (caught) {
      return { data: null, error: `Adres kaydedilemedi. ${authErrorMessage(caught)}` }
    }
  }

  async function remove(id: string): Promise<Result<true>> {
    const ref = target()
    if (!ref) return { data: null, error: 'Giriş yapmalısın.' }
    try {
      await deleteDoc(doc(ref, id))
      addresses.value = addresses.value.filter((item) => item.id !== id)
      return { data: true, error: null }
    } catch (caught) {
      return { data: null, error: `Adres silinemedi. ${authErrorMessage(caught)}` }
    }
  }

  // Başka bir hesaba geçilirse önceki kişinin adresleri görünmesin.
  watch(
    () => auth.user?.id,
    (uid) => {
      if (uid !== loadedFor.value) {
        addresses.value = []
        loadedFor.value = null
      }
    },
  )

  return { addresses, load, save, remove }
}
