/** Bilgilendirme sayfalarının içerik tipleri */

export interface FaqEntry {
  question: string
  answer: string
}

export interface FaqGroup {
  title: string
  entries: FaqEntry[]
}

export type ContactSubject = 'order' | 'return' | 'product' | 'account' | 'other'

export interface ContactMessage {
  name: string
  email: string
  subject: ContactSubject
  message: string
}
