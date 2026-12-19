import { Router } from 'express'
import type { ApiResponse } from '../../../types/api'
import type { HomeData } from '../../../types/home'
import { toSummary } from '../catalog'
import { home, products } from '../data'

export const homeRouter = Router()

homeRouter.get('/', (_req, res) => {
  const body: ApiResponse<HomeData> = {
    data: {
      ...home,
      featuredCollections: home.featuredCollections.map(({ productSlugs, ...collection }) => ({
        ...collection,
        // Sıralama home.json'daki slug sırasını izler.
        products: productSlugs
          .flatMap((slug) => products.filter((product) => product.slug === slug))
          .map(toSummary),
      })),
    },
  }
  res.json(body)
})
