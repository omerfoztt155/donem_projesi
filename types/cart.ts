import type { ProductColor, ProductImage } from './catalog'

export interface CartItem {
  /** Ürün, renk ve bedenin birleşimi; aynı ürünün iki bedeni iki ayrı satırdır */
  id: string
  productSlug: string
  name: string
  image: ProductImage
  color: ProductColor
  size: string
  price: number
  salePrice: number | null
  quantity: number
}
