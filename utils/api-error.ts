import type { ApiErrorDetail, ApiErrorResponse } from '~/types/api'

/** API'den dönen veya bağlantı kurulamadığında oluşan hata */
export class ApiRequestError extends Error {
  constructor(
    message: string,
    /** HTTP durum kodu; sunucuya hiç ulaşılamadıysa null */
    readonly status: number | null,
    readonly details: ApiErrorDetail[] = [],
  ) {
    super(message)
    this.name = 'ApiRequestError'
  }
}

export function isApiErrorResponse(value: unknown): value is ApiErrorResponse {
  if (typeof value !== 'object' || value === null || !('error' in value)) return false
  const { error } = value
  return (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof error.message === 'string'
  )
}

export function errorMessage(error: unknown): string {
  return error instanceof ApiRequestError ? error.message : 'Beklenmeyen bir hata oluştu.'
}

/** Veri gelmeyince sayfayı error.vue'ya yönlendirir; 404 yanıtı 404 olarak kalır. */
export function toPageError(error: { statusCode?: number; message: string } | null | undefined) {
  return createError({
    statusCode: error?.statusCode ?? 503,
    message: error?.message,
    fatal: true,
  })
}
