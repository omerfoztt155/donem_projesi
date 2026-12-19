import { Router } from 'express'
import type { ApiResponse } from '../../../types/api'
import type { Brand, Campaign, Category } from '../../../types/catalog'
import { brands, campaigns, categories } from '../data'
import { notFound } from '../errors'

export const catalogRouter = Router()

/** Aynı yapıdaki kaynaklar için liste ve detay uçlarını ekler. */
function addResource<T extends { slug: string }>(path: string, items: T[], label: string): void {
  catalogRouter.get(`/${path}`, (_req, res) => {
    const body: ApiResponse<T[]> = { data: items }
    res.json(body)
  })

  catalogRouter.get(`/${path}/:slug`, (req, res) => {
    const item = items.find(({ slug }) => slug === req.params.slug)
    if (!item) throw notFound(`${label} bulunamadı: ${req.params.slug}`)
    const body: ApiResponse<T> = { data: item }
    res.json(body)
  })
}

addResource<Category>('categories', categories, 'Kategori')
addResource<Brand>('brands', brands, 'Marka')
addResource<Campaign>('campaigns', campaigns, 'Kampanya')
