export type Gender = 'women' | 'men' | 'unisex' | 'kids'

export type CategoryGroup = 'shoes' | 'accessories'

export type ProductSort = 'recommended' | 'price-asc' | 'price-desc' | 'newest' | 'best-selling'

export interface ProductImage {
  /** Ürün görsellerinde {color} yerine seçili rengin slug'ı gelir; bkz. colorImage */
  src: string
  alt: string
  /** Aynı fotoğrafın yakın planı */
  zoom?: 'toe' | 'heel'
}

export interface ProductColor {
  slug: string
  name: string
  hex: string
}

export interface ProductSize {
  label: string
  inStock: boolean
}

export interface Product {
  id: string
  slug: string
  name: string
  description: string
  features: string[]
  material: string
  /** Marka slug'ı */
  brand: string
  /** Kart ve ürün sayfasındaki etiket; ör. "Geniş Kalıp" */
  tag?: string
  /** Kategori slug'ı */
  category: string
  gender: Gender
  /** TL cinsinden liste fiyatı */
  price: number
  /** İndirim yoksa null */
  salePrice: number | null
  colors: ProductColor[]
  sizes: ProductSize[]
  images: ProductImage[]
  /** Ürünün dahil olduğu kampanya slug'ları */
  campaigns: string[]
  soldCount: number
  createdAt: string
}

/** Liste ve kartlarda kullanılan, uzun metinleri içermeyen ürün */
export type ProductSummary = Omit<Product, 'description' | 'features' | 'material'>

export interface Category {
  id: string
  slug: string
  name: string
  group: CategoryGroup
  description: string
  image: ProductImage
}

export interface Brand {
  id: string
  slug: string
  name: string
  description: string
}

export interface Campaign {
  id: string
  slug: string
  title: string
  description: string
  image: ProductImage
  startsAt: string
  endsAt: string
}

export interface FilterOption {
  value: string
  label: string
  count: number
}

export interface ColorFilterOption extends FilterOption {
  hex: string
}

export interface ProductFilters {
  categories: FilterOption[]
  brands: FilterOption[]
  genders: FilterOption[]
  colors: ColorFilterOption[]
  sizes: FilterOption[]
  price: { min: number; max: number }
}

/** Kullanıcının seçtiği filtreler; adlar API parametreleriyle aynıdır */
export interface ProductFilterSelection {
  category: string[]
  brand: string[]
  gender: string[]
  color: string[]
  size: string[]
  minPrice: number | null
  maxPrice: number | null
}

/** Sayfanın sabit kapsamı; ör. kategori sayfasında { category: 'bot' } */
export interface ProductScope {
  category?: string
  brand?: string
  gender?: Gender
  campaign?: string
}

/** Kullanıcının adres çubuğunda duran liste tercihleri */
export interface ListingCriteria {
  search: string
  selection: ProductFilterSelection
  sort: ProductSort
  page: number
}

export interface SearchSuggestions {
  products: Pick<ProductSummary, 'slug' | 'name' | 'price' | 'salePrice' | 'images'>[]
  categories: Pick<Category, 'slug' | 'name'>[]
  brands: Pick<Brand, 'slug' | 'name'>[]
}
