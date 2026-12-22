import { readFileSync } from 'node:fs'
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing'
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore'
import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest'

let env: RulesTestEnvironment

const ayse = () => env.authenticatedContext('ayse', { email: 'ayse@example.com' }).firestore()
const mehmet = () => env.authenticatedContext('mehmet', { email: 'mehmet@example.com' }).firestore()
const guest = () => env.unauthenticatedContext().firestore()

const cartLine = { id: 'satir', productSlug: 'urun', quantity: 1 }
const cart = (items: unknown[] = [cartLine]) => ({ items, updatedAt: serverTimestamp() })
const favorites = (slugs: string[] = ['urun']) => ({ slugs, updatedAt: serverTimestamp() })
const profile = (extra: Record<string, unknown> = {}) => ({
  displayName: 'Ayşe Yılmaz',
  email: 'ayse@example.com',
  createdAt: serverTimestamp(),
  ...extra,
})

const address = {
  title: 'Ev',
  fullName: 'Ayşe Yılmaz',
  phone: '05321234567',
  city: 'İstanbul',
  district: 'Kadıköy',
  line: 'Örnek Mahallesi, Deneme Sokak No: 1',
  postalCode: '34710',
}
const order = (extra: Record<string, unknown> = {}) => ({
  userId: 'ayse',
  items: [cartLine],
  address,
  shipping: { method: 'standard', label: 'Standart kargo', fee: 89 },
  payment: { method: 'card' },
  totals: { subtotal: 1200, discount: 200, shipping: 89, total: 1089 },
  status: 'received',
  createdAt: serverTimestamp(),
  ...extra,
})

beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-koyverse',
    firestore: { rules: readFileSync('firestore.rules', 'utf8'), host: '127.0.0.1', port: 8080 },
  })
})

beforeEach(() => env.clearFirestore())
afterAll(() => env.cleanup())

describe('carts', () => {
  it('kullanıcı kendi sepetini yazıp okuyabilir', async () => {
    await assertSucceeds(setDoc(doc(ayse(), 'carts/ayse'), cart()))
    await assertSucceeds(getDoc(doc(ayse(), 'carts/ayse')))
  })

  it('başkasının sepetini okuyamaz, yazamaz, silemez', async () => {
    await assertSucceeds(setDoc(doc(ayse(), 'carts/ayse'), cart()))
    await assertFails(getDoc(doc(mehmet(), 'carts/ayse')))
    await assertFails(setDoc(doc(mehmet(), 'carts/ayse'), cart()))
    await assertFails(deleteDoc(doc(mehmet(), 'carts/ayse')))
  })

  it('giriş yapmamış kişi hiçbir sepete erişemez', async () => {
    await assertFails(getDoc(doc(guest(), 'carts/ayse')))
    await assertFails(setDoc(doc(guest(), 'carts/ayse'), cart()))
  })

  it('beklenmeyen alan, liste olmayan items ve 50 satır üstü reddedilir', async () => {
    await assertFails(setDoc(doc(ayse(), 'carts/ayse'), { ...cart(), admin: true }))
    await assertFails(
      setDoc(doc(ayse(), 'carts/ayse'), { items: 'x', updatedAt: serverTimestamp() }),
    )
    await assertFails(setDoc(doc(ayse(), 'carts/ayse'), cart(Array(51).fill(cartLine))))
    await assertSucceeds(setDoc(doc(ayse(), 'carts/ayse'), cart(Array(50).fill(cartLine))))
  })

  it('updatedAt istemcinin saati olamaz, sunucu zamanı olmalı', async () => {
    await assertFails(setDoc(doc(ayse(), 'carts/ayse'), { items: [], updatedAt: new Date() }))
  })
})

describe('favorites', () => {
  it('yalnızca sahibi erişebilir', async () => {
    await assertSucceeds(setDoc(doc(ayse(), 'favorites/ayse'), favorites()))
    await assertSucceeds(getDoc(doc(ayse(), 'favorites/ayse')))
    await assertFails(getDoc(doc(mehmet(), 'favorites/ayse')))
    await assertFails(setDoc(doc(guest(), 'favorites/ayse'), favorites()))
  })

  it('200 favori üstü reddedilir', async () => {
    const many = Array.from({ length: 201 }, (_, i) => `urun-${i}`)
    await assertFails(setDoc(doc(ayse(), 'favorites/ayse'), favorites(many)))
  })
})

describe('users', () => {
  it('kullanıcı kendi profilini oluşturup okuyabilir', async () => {
    await assertSucceeds(setDoc(doc(ayse(), 'users/ayse'), profile()))
    await assertSucceeds(getDoc(doc(ayse(), 'users/ayse')))
    await assertFails(getDoc(doc(mehmet(), 'users/ayse')))
  })

  it('profildeki e-posta oturumdaki e-postayla aynı olmalı', async () => {
    await assertFails(setDoc(doc(ayse(), 'users/ayse'), profile({ email: 'baska@example.com' })))
  })

  it('kısa ad ve fazladan alan (ör. rol) reddedilir', async () => {
    await assertFails(setDoc(doc(ayse(), 'users/ayse'), profile({ displayName: 'A' })))
    await assertFails(setDoc(doc(ayse(), 'users/ayse'), profile({ role: 'admin' })))
  })

  it('yalnızca ad güncellenebilir, profil silinemez', async () => {
    await assertSucceeds(setDoc(doc(ayse(), 'users/ayse'), profile()))
    await assertSucceeds(updateDoc(doc(ayse(), 'users/ayse'), { displayName: 'Ayşe Kaya' }))
    await assertFails(updateDoc(doc(ayse(), 'users/ayse'), { email: 'yeni@example.com' }))
    await assertFails(deleteDoc(doc(ayse(), 'users/ayse')))
  })
})

describe('orders', () => {
  it('kullanıcı kendi siparişini oluşturup okuyabilir', async () => {
    await assertSucceeds(setDoc(doc(ayse(), 'orders/o1'), order()))
    await assertSucceeds(getDoc(doc(ayse(), 'orders/o1')))
  })

  it('başkası adına sipariş oluşturulamaz, başkasının siparişi okunamaz', async () => {
    await assertFails(setDoc(doc(mehmet(), 'orders/o2'), order()))
    await assertSucceeds(setDoc(doc(ayse(), 'orders/o1'), order()))
    await assertFails(getDoc(doc(mehmet(), 'orders/o1')))
    await assertFails(getDoc(doc(guest(), 'orders/o1')))
  })

  it('liste sorgusu yalnızca kendi siparişleriyle sınırlıysa çalışır', async () => {
    await assertSucceeds(
      getDocs(query(collection(ayse(), 'orders'), where('userId', '==', 'ayse'))),
    )
    await assertFails(getDocs(collection(ayse(), 'orders')))
  })

  it('sipariş değiştirilemez ve silinemez', async () => {
    await assertSucceeds(setDoc(doc(ayse(), 'orders/o1'), order()))
    await assertFails(updateDoc(doc(ayse(), 'orders/o1'), { status: 'shipped' }))
    await assertFails(deleteDoc(doc(ayse(), 'orders/o1')))
  })

  it('kart bilgisi, tutarsız toplam, boş sepet ve hatalı adres reddedilir', async () => {
    const refFor = () => doc(ayse(), 'orders/o3')
    await assertFails(
      setDoc(refFor(), order({ payment: { method: 'card', number: '4242424242424242' } })),
    )
    await assertFails(
      setDoc(
        refFor(),
        order({ totals: { subtotal: 1200, discount: 200, shipping: 89, total: 1 } }),
      ),
    )
    await assertFails(setDoc(refFor(), order({ items: [] })))
    await assertFails(setDoc(refFor(), order({ address: { ...address, phone: '123' } })))
    await assertFails(setDoc(refFor(), order({ status: 'shipped' })))
  })
})

describe('addresses', () => {
  it('kullanıcı kendi adresini ekler, günceller, okur ve siler', async () => {
    const ref = () => doc(ayse(), 'users/ayse/addresses/a1')
    await assertSucceeds(setDoc(ref(), address))
    await assertSucceeds(setDoc(ref(), { ...address, title: 'İş' }))
    await assertSucceeds(getDocs(collection(ayse(), 'users/ayse/addresses')))
    await assertSucceeds(deleteDoc(ref()))
  })

  it('başkasının adresleri okunamaz ve yazılamaz', async () => {
    await assertSucceeds(setDoc(doc(ayse(), 'users/ayse/addresses/a1'), address))
    await assertFails(getDocs(collection(mehmet(), 'users/ayse/addresses')))
    await assertFails(setDoc(doc(mehmet(), 'users/ayse/addresses/a2'), address))
    await assertFails(deleteDoc(doc(mehmet(), 'users/ayse/addresses/a1')))
    await assertFails(getDocs(collection(guest(), 'users/ayse/addresses')))
  })

  it('hatalı veya fazla alanlı adres reddedilir', async () => {
    const ref = doc(ayse(), 'users/ayse/addresses/a1')
    await assertFails(setDoc(ref, { ...address, postalCode: '12' }))
    await assertFails(setDoc(ref, { ...address, note: 'fazla' }))
  })
})

const review = (extra: Record<string, unknown> = {}) => ({
  productSlug: 'urun',
  productName: 'Örnek Ürün',
  userId: 'ayse',
  displayName: 'Ayşe Yılmaz',
  rating: 5,
  text: 'Rahat ve kalıbı tam oturuyor.',
  createdAt: serverTimestamp(),
  ...extra,
})

describe('reviews', () => {
  it('kullanıcı yorum yazar, düzenler ve siler; herkes okur', async () => {
    const ref = () => doc(ayse(), 'reviews/urun_ayse')
    await assertSucceeds(setDoc(ref(), review()))
    await assertSucceeds(setDoc(ref(), review({ rating: 4 })))
    await assertSucceeds(getDoc(doc(guest(), 'reviews/urun_ayse')))
    await assertSucceeds(
      getDocs(query(collection(guest(), 'reviews'), where('productSlug', '==', 'urun'))),
    )
    await assertSucceeds(deleteDoc(ref()))
  })

  it('başkası adına yorum yazılamaz, başkasının yorumu silinemez', async () => {
    await assertFails(setDoc(doc(mehmet(), 'reviews/urun_ayse'), review()))
    await assertFails(setDoc(doc(mehmet(), 'reviews/urun_mehmet'), review()))
    await assertFails(setDoc(doc(guest(), 'reviews/urun_ayse'), review()))
    await assertSucceeds(setDoc(doc(ayse(), 'reviews/urun_ayse'), review()))
    await assertFails(deleteDoc(doc(mehmet(), 'reviews/urun_ayse')))
  })

  it('belge kimliği ürün ve kullanıcıyla eşleşmeli', async () => {
    await assertFails(setDoc(doc(ayse(), 'reviews/rastgele'), review()))
    await assertFails(setDoc(doc(ayse(), 'reviews/baska_ayse'), review()))
  })

  it('geçersiz puan, kısa metin ve fazla alan reddedilir', async () => {
    const ref = () => doc(ayse(), 'reviews/urun_ayse')
    await assertFails(setDoc(ref(), review({ rating: 6 })))
    await assertFails(setDoc(ref(), review({ rating: 4.5 })))
    await assertFails(setDoc(ref(), review({ text: 'kısa' })))
    await assertFails(setDoc(ref(), review({ verified: true })))
  })
})

describe('diğer yollar', () => {
  it('kurallarda adı geçmeyen koleksiyon kapalıdır', async () => {
    await assertFails(setDoc(doc(ayse(), 'gizli/1'), { total: 1 }))
    await assertFails(getDoc(doc(ayse(), 'gizli/1')))
  })
})
