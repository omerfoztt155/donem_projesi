import type { ProductFilters, ProductSummary } from '~/types/catalog'

// Yalnızca /dev/components sayfası kullanır; böylece sayfa API kapalıyken de açılır.

const blue = { slug: 'mavi', name: 'Mavi', hex: '#3f7cc4' }
const orange = { slug: 'turuncu', name: 'Turuncu', hex: '#dd6b2c' }
const white = { slug: 'beyaz', name: 'Beyaz', hex: '#ffffff' }
const black = { slug: 'siyah', name: 'Siyah', hex: '#1c1c1c' }

function sample(
  id: string,
  category: string,
  overrides: Pick<ProductSummary, 'name' | 'price' | 'salePrice' | 'colors' | 'sizes' | 'tag'>,
): ProductSummary {
  return {
    id,
    slug: id,
    category,
    brand: 'koyverse',
    gender: 'unisex',
    images: ([undefined, 'toe', 'heel'] as const).map((zoom, view) => ({
      src: `/images/products/${category}-1-{color}.webp`,
      alt: `${overrides.name}, görsel ${view + 1}`,
      zoom,
    })),
    campaigns: [],
    soldCount: 0,
    createdAt: '2026-12-01',
    ...overrides,
  }
}

export const sampleProducts: ProductSummary[] = [
  sample('ornek-indirimli', 'yuksek-bilekli', {
    name: 'İndirimli örnek',
    tag: 'Geniş Kalıp',
    price: 2899,
    salePrice: 2029,
    colors: [blue, orange, white, black],
    sizes: [
      { label: '38', inStock: true },
      { label: '39', inStock: false },
      { label: '40', inStock: true },
    ],
  }),
  sample('ornek-normal', 'corap', {
    name: 'İndirimsiz örnek',
    price: 1299,
    salePrice: null,
    colors: [orange, blue],
    sizes: [{ label: '39-42', inStock: true }],
  }),
  sample('ornek-tukenen', 'platform', {
    name: 'Tükenmiş örnek',
    price: 1599,
    salePrice: null,
    colors: [black],
    sizes: [{ label: '41', inStock: false }],
  }),
  sample('ornek-uzun-ad', 'bot', {
    name: 'Adı iki satıra taşacak kadar uzun olan su itici kışlık örnek bot',
    price: 12499,
    salePrice: 9999,
    colors: [white],
    sizes: [{ label: '42', inStock: true }],
  }),
]

export const sampleFilters: ProductFilters = {
  categories: [
    { value: 'bot', label: 'Bot', count: 8 },
    { value: 'corap', label: 'Çorap', count: 5 },
  ],
  brands: [{ value: 'koyverse', label: 'Koyverse', count: 13 }],
  genders: [
    { value: 'women', label: 'Kadın', count: 6 },
    { value: 'men', label: 'Erkek', count: 7 },
  ],
  colors: [blue, orange, white, black].map(({ slug, name, hex }) => ({
    value: slug,
    label: name,
    hex,
    count: 3,
  })),
  sizes: ['38', '39', '40', '35-38', '39-42'].map((size) => ({
    value: size,
    label: size,
    count: 2,
  })),
  price: { min: 199, max: 4999 },
}
