import type { ProductImage } from '~/types/catalog'

/** "bot-1-{color}.webp" adresini seçili rengin dosyasına çevirir. */
export function colorImage(image: ProductImage, colorSlug = ''): ProductImage {
  return { ...image, src: image.src.replace('{color}', colorSlug) }
}

/** Etiketli ürün, adı aynı olan etiketsiz üründen sepette ve başlıkta ayrılır. */
export function productTitle({ name, tag }: { name: string; tag?: string }): string {
  return tag ? `${name} (${tag})` : name
}
