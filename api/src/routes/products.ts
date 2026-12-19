import { Router } from 'express'
import type { ApiResponse, PaginatedResponse } from '../../../types/api'
import type { Product, ProductFilters, ProductSummary } from '../../../types/catalog'
import { buildFilters, filterProducts, relatedProducts, sortProducts, toSummary } from '../catalog'
import { products } from '../data'
import { notFound } from '../errors'
import { parseProductFilterQuery, parseProductListQuery } from '../query'

export const productsRouter = Router()

function findProduct(slug: string): Product {
  const product = products.find((item) => item.slug === slug)
  if (!product) throw notFound(`Ürün bulunamadı: ${slug}`)
  return product
}

productsRouter.get('/', (req, res) => {
  const query = parseProductListQuery(req.query)
  const matched = sortProducts(filterProducts(products, query), query.sort)
  const start = (query.page - 1) * query.pageSize

  const body: PaginatedResponse<ProductSummary> = {
    data: matched.slice(start, start + query.pageSize).map(toSummary),
    meta: {
      page: query.page,
      pageSize: query.pageSize,
      totalItems: matched.length,
      totalPages: Math.ceil(matched.length / query.pageSize),
    },
  }
  res.json(body)
})

// '/:slug' rotasından önce gelmeli; yoksa "filters" bir ürün slug'ı sanılır.
productsRouter.get('/filters', (req, res) => {
  const query = parseProductFilterQuery(req.query)
  const body: ApiResponse<ProductFilters> = {
    data: buildFilters(filterProducts(products, query)),
  }
  res.json(body)
})

productsRouter.get('/:slug', (req, res) => {
  const body: ApiResponse<Product> = { data: findProduct(req.params.slug) }
  res.json(body)
})

productsRouter.get('/:slug/related', (req, res) => {
  const product = findProduct(req.params.slug)
  const body: ApiResponse<ProductSummary[]> = {
    data: relatedProducts(products, product).map(toSummary),
  }
  res.json(body)
})
