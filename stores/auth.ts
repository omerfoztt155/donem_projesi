import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { doc, serverTimestamp, setDoc, updateDoc, waitForPendingWrites } from 'firebase/firestore'
import type { RegisterInput, User, UserProfileDocument } from '~/types/user'

const UNAVAILABLE = 'Giriş sistemi şu an kullanılamıyor: Firebase ayarları eksik.'

export const useAuthStore = defineStore('auth', () => {
  const nuxtApp = useNuxtApp()

  const user = ref<User | null>(null)
  /** Firebase ilk oturum bilgisini verdiğinde true olur; o ana kadar kimin girdiği bilinmez */
  const ready = ref(false)
  const loading = ref(false)
  const error = ref<string | null>(null)
  /** Sepet ve favoriler Firestore'dan okunurken true */
  const syncing = ref(false)
  const syncError = ref<string | null>(null)

  const isLoggedIn = computed(() => user.value !== null)

  let resolveReady: () => void = () => {}
  const readyPromise = new Promise<void>((resolve) => (resolveReady = resolve))

  /** Middleware, oturum bilgisi gelmeden karar vermesin diye bunu bekler. */
  function whenReady(): Promise<void> {
    return readyPromise
  }

  function applySession(session: User | null) {
    user.value = session
    ready.value = true
    resolveReady()
  }

  /** Firebase ayarı yoksa site misafir olarak çalışır; hata, form gönderilince gösterilir. */
  function markUnavailable() {
    applySession(null)
  }

  /** İşlemi yükleniyor ve hata durumuyla sarar; store hatayı fırlatmaz. */
  async function run(task: () => Promise<void>): Promise<boolean> {
    if (!nuxtApp.$firebase) {
      error.value = UNAVAILABLE
      return false
    }
    loading.value = true
    error.value = null
    try {
      await task()
      return true
    } catch (caught) {
      error.value = authErrorMessage(caught)
      return false
    } finally {
      loading.value = false
    }
  }

  function register({ displayName, email, password }: RegisterInput) {
    return run(async () => {
      const { auth, db } = nuxtApp.$firebase!
      const credential = await createUserWithEmailAndPassword(auth, email.trim(), password)
      const name = displayName.trim()
      await updateProfile(credential.user, { displayName: name })
      // Oturum olayı ad kaydedilmeden önce gelir; ad burada eklenir.
      user.value = {
        id: credential.user.uid,
        email: credential.user.email ?? '',
        displayName: name,
      }
      const profile: UserProfileDocument = {
        displayName: name,
        email: credential.user.email ?? '',
        createdAt: serverTimestamp(),
      }
      await setDoc(doc(db, 'users', credential.user.uid), profile)
    })
  }

  function login(email: string, password: string) {
    return run(async () => {
      await signInWithEmailAndPassword(nuxtApp.$firebase!.auth, email.trim(), password)
    })
  }

  function logout() {
    return run(async () => {
      const { auth, db } = nuxtApp.$firebase!
      // Son sepet değişikliği yazılmadan çıkılırsa kural yazmayı reddeder; önce beklenir.
      await waitForPendingWrites(db)
      await signOut(auth)
    })
  }

  /**
   * Kayıtlı olmayan e-postada da başarılı döner: aksi hâlde form, hangi adreslerin
   * kayıtlı olduğunu öğrenmek için kullanılabilirdi.
   */
  function resetPassword(email: string) {
    return run(async () => {
      try {
        await sendPasswordResetEmail(nuxtApp.$firebase!.auth, email.trim())
      } catch (caught) {
        if (firebaseErrorCode(caught) !== 'auth/user-not-found') throw caught
      }
    })
  }

  /** Profildeki adı hem Firebase Auth'ta hem users/{uid} belgesinde günceller. */
  function updateDisplayName(displayName: string) {
    return run(async () => {
      const { auth, db } = nuxtApp.$firebase!
      const current = auth.currentUser
      if (!current || !user.value) throw new Error('not-signed-in')
      const name = displayName.trim()
      await updateProfile(current, { displayName: name })
      await updateDoc(doc(db, 'users', current.uid), { displayName: name })
      user.value = { ...user.value, displayName: name }
    })
  }

  function clearError() {
    error.value = null
  }

  return {
    user,
    ready,
    loading,
    error,
    syncing,
    syncError,
    isLoggedIn,
    whenReady,
    applySession,
    markUnavailable,
    register,
    login,
    logout,
    resetPassword,
    updateDisplayName,
    clearError,
  }
})
