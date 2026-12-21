import { getApps, initializeApp } from 'firebase/app'
import { connectAuthEmulator, getAuth, onAuthStateChanged, type Auth } from 'firebase/auth'
import { connectFirestoreEmulator, getFirestore, type Firestore } from 'firebase/firestore'

export interface FirebaseServices {
  auth: Auth
  db: Firestore
}

/**
 * Firebase yalnızca tarayıcıda başlar: oturum bilgisi tarayıcıda saklanır ve
 * kullanıcıya özel sayfalar zaten CSR çalışır. Anahtarlar .env'den gelir.
 */
type ProvidedFirebase = { provide: { firebase: FirebaseServices | null } }

export default defineNuxtPlugin((): ProvidedFirebase => {
  const config = useRuntimeConfig().public
  const authStore = useAuthStore()
  const emulator = config.firebaseEmulator === true

  // Emülatörde gerçek proje gerekmez; "demo-" ile başlayan kimlik buluta bağlanmaz.
  const options = {
    apiKey: config.firebaseApiKey || (emulator ? 'demo-key' : ''),
    authDomain: config.firebaseAuthDomain,
    projectId: config.firebaseProjectId || (emulator ? 'demo-koyverse' : ''),
    storageBucket: config.firebaseStorageBucket,
    messagingSenderId: config.firebaseMessagingSenderId,
    appId: config.firebaseAppId,
  }

  if (!options.apiKey || !options.projectId) {
    authStore.markUnavailable()
    return { provide: { firebase: null } }
  }

  // Sayfa yenilenmeden kod değişirse (HMR) aynı uygulama yeniden kullanılır.
  const firstStart = getApps().length === 0
  const app = firstStart ? initializeApp(options) : getApps()[0]!
  const firebase: FirebaseServices = { auth: getAuth(app), db: getFirestore(app) }

  if (emulator && firstStart) {
    connectAuthEmulator(firebase.auth, 'http://127.0.0.1:9099', { disableWarnings: true })
    connectFirestoreEmulator(firebase.db, '127.0.0.1', 8080)
  }

  onAuthStateChanged(firebase.auth, (user) =>
    authStore.applySession(
      user ? { id: user.uid, email: user.email ?? '', displayName: user.displayName ?? '' } : null,
    ),
  )

  return { provide: { firebase } }
})
