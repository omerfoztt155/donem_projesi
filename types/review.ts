/** Firestore: reviews/{productSlug}_{uid}. Kimlik sayesinde her kullanıcı bir ürüne bir yorum yazar. */
export interface ReviewDocument {
  productSlug: string
  /** Yorumlarım sayfasında bağlantı için ürünün adı */
  productName: string
  userId: string
  /** Yorum anındaki ad; herkese görünür */
  displayName: string
  /** 1-5 arası tam sayı */
  rating: number
  text: string
  createdAt: unknown
}

export interface Review extends Omit<ReviewDocument, 'createdAt'> {
  id: string
  createdAt: Date | null
}

export interface ReviewInput {
  rating: number
  text: string
}
