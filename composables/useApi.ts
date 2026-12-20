import { FetchError } from 'ofetch'
import type { ApiResponse, PaginatedResponse } from '~/types/api'
import type { Product, ProductFilters, ProductSummary } from '~/types/catalog'

type QueryParams = Record<string, string | number | undefined>

function toApiRequestError(error: unknown): ApiRequestError {
  if (error instanceof FetchError && error.status) {
    const body: unknown = error.data
    return isApiErrorResponse(body)
      ? new ApiRequestError(body.error.message, error.status, body.error.details)
      : new ApiRequestError('Sunucu beklenmeyen bir yanıt verdi.', error.status)
  }
  return new ApiRequestError('Sunucuya ulaşılamadı. Biraz sonra yeniden dene.', null)
}

/** Express API'ye giden bütün istekler buradan geçer. */
export function useApi() {
  const baseURL = useRuntimeConfig().public.apiBase

  async function get<T>(path: string, query?: QueryParams): Promise<T> {
    try {
      return await $fetch<T>(path, { baseURL, query, timeout: 8000 })
    } catch (error) {
      throw toApiRequestError(error)
    }
  }

  return {
    getProducts: (query?: QueryParams) =>
      get<PaginatedResponse<ProductSummary>>('/products', query),
    getProductFilters: () => get<ApiResponse<ProductFilters>>('/products/filters'),
    getProduct: (slug: string) =>
      get<ApiResponse<Product>>(`/products/${encodeURIComponent(slug)}`),
  }
}
