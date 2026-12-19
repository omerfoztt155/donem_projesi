import { readFileSync } from 'node:fs'
import type { Brand, Campaign, Category, Product } from '../../types/catalog'
import type { HomeSource } from '../../types/home'

function readJson<T>(fileName: string): T {
  const url = new URL(`../data/${fileName}`, import.meta.url)
  return JSON.parse(readFileSync(url, 'utf-8')) as T
}

// Dosyalar sunucu açılırken bir kez okunur. Tutarlılıkları tests/data.test.ts ile denetlenir.
export const products = readJson<Product[]>('products.json')
export const categories = readJson<Category[]>('categories.json')
export const brands = readJson<Brand[]>('brands.json')
export const campaigns = readJson<Campaign[]>('campaigns.json')
export const home = readJson<HomeSource>('home.json')
