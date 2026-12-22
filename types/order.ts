import type { CartItem } from './cart'

/** Teslimat adresi. Kayıtlı adreslerde ve siparişte aynı biçim kullanılır. */
export interface Address {
  /** Adresin adı: Ev, İş ... */
  title: string
  fullName: string
  /** Yalnızca rakam: 05xxxxxxxxx */
  phone: string
  city: string
  district: string
  line: string
  postalCode: string
}

export type ShippingMethod = 'standard' | 'express'

export interface ShippingOption {
  method: ShippingMethod
  label: string
  description: string
  fee: number
}

export interface OrderTotals {
  /** İndirimsiz ürün toplamı */
  subtotal: number
  discount: number
  shipping: number
  /** Ödenecek tutar */
  total: number
}

/** Ödeme bilgisi yalnızca formda durur; Firestore'a yazılmaz. */
export interface PaymentCard {
  holder: string
  number: string
  expiry: string
  cvc: string
}

export type OrderStatus = 'received'

/** Firestore: orders/{orderId} */
export interface OrderDocument {
  userId: string
  items: CartItem[]
  address: Address
  shipping: { method: ShippingMethod; label: string; fee: number }
  /** Kart numarası saklanmaz; yalnızca yöntem yazılır */
  payment: { method: 'card' }
  totals: OrderTotals
  status: OrderStatus
  createdAt: unknown
}

export interface Order extends Omit<OrderDocument, 'createdAt'> {
  id: string
  createdAt: Date | null
}

export type CheckoutStep = 'address' | 'shipping' | 'payment'

/** Firestore: users/{uid}/addresses/{addressId} */
export interface SavedAddress extends Address {
  id: string
}
