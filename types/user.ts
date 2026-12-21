import type { CartItem } from './cart'

/** Oturum açmış kullanıcı; Firebase Auth'tan gelen alanların sade kopyası */
export interface User {
  id: string
  email: string
  displayName: string
}

/** Firestore: users/{uid}. Kayıtta oluşturulur. */
export interface UserProfileDocument {
  displayName: string
  email: string
  createdAt: unknown
}

/** Firestore: carts/{uid}. Belgenin kimliği kullanıcının uid'sidir. */
export interface CartDocument {
  items: CartItem[]
  updatedAt: unknown
}

/** Firestore: favorites/{uid} */
export interface FavoritesDocument {
  slugs: string[]
  updatedAt: unknown
}

export interface RegisterInput {
  displayName: string
  email: string
  password: string
}
