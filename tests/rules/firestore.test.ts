import { readFileSync } from 'node:fs'
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing'
import { deleteDoc, doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore'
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

describe('diğer yollar', () => {
  it('kurallarda adı geçmeyen koleksiyon kapalıdır', async () => {
    await assertFails(setDoc(doc(ayse(), 'orders/1'), { total: 1 }))
    await assertFails(getDoc(doc(ayse(), 'orders/1')))
  })
})
