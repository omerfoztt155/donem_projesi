import type { ProductImage, ProductSummary } from './catalog'

export interface Announcement {
  id: string
  text: string
  link: string
}

export interface Banner {
  id: string
  title: string
  subtitle: string
  ctaLabel: string
  link: string
  image: ProductImage
  /** dark: koyu zemin, açık yazı */
  theme: 'dark' | 'light'
}

export interface HomeTile {
  id: string
  title: string
  link: string
  image: ProductImage
}

interface CollectionBase {
  slug: string
  title: string
  description: string
  link: string
}

/** home.json içindeki hâli: ürünler slug ile tutulur */
export interface FeaturedCollectionSource extends CollectionBase {
  productSlugs: string[]
}

/** API yanıtındaki hâli: slug'lar ürünlere çevrilmiştir */
export interface FeaturedCollection extends CollectionBase {
  products: ProductSummary[]
}

interface HomeBase {
  announcements: Announcement[]
  banners: Banner[]
  tiles: HomeTile[]
}

export interface HomeSource extends HomeBase {
  featuredCollections: FeaturedCollectionSource[]
}

export interface HomeData extends HomeBase {
  featuredCollections: FeaturedCollection[]
}
