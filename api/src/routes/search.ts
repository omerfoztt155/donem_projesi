import { Router } from 'express'
import type { ApiResponse } from '../../../types/api'
import type { SearchSuggestions } from '../../../types/catalog'
import { matchesSearch, normalizeText, sortProducts } from '../catalog'
import { brands, categories, products } from '../data'
import { parseSuggestionQuery } from '../query'

export const searchRouter = Router()

searchRouter.get('/suggestions', (req, res) => {
  const term = parseSuggestionQuery(req.query)
  const byName = ({ name }: { name: string }) => normalizeText(name).includes(normalizeText(term))
  const matched = products.filter((product) => matchesSearch(product, term))

  const body: ApiResponse<SearchSuggestions> = {
    data: {
      products: sortProducts(matched, 'best-selling')
        .slice(0, 6)
        .map(({ slug, name, price, salePrice, images }) => ({
          slug,
          name,
          price,
          salePrice,
          images,
        })),
      categories: categories.filter(byName).map(({ slug, name }) => ({ slug, name })),
      brands: brands.filter(byName).map(({ slug, name }) => ({ slug, name })),
    },
  }
  res.json(body)
})
