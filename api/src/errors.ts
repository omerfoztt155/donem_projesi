import type { ErrorRequestHandler, RequestHandler } from 'express'
import type { ApiErrorCode, ApiErrorDetail, ApiErrorResponse } from '../../types/api'

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: ApiErrorCode,
    message: string,
    readonly details?: ApiErrorDetail[],
  ) {
    super(message)
  }
}

export function notFound(message: string): ApiError {
  return new ApiError(404, 'NOT_FOUND', message)
}

export function badRequest(details: ApiErrorDetail[]): ApiError {
  return new ApiError(400, 'BAD_REQUEST', 'Sorgu parametreleri hatalı.', details)
}

export const notFoundHandler: RequestHandler = (req) => {
  throw notFound(`Adres bulunamadı: ${req.path}`)
}

// Express, hata yakalayıcıyı dört parametresinden tanır; _next bu yüzden duruyor.
export const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
  let apiError: ApiError

  if (error instanceof ApiError) {
    apiError = error
  } else if (error instanceof URIError) {
    // Örn. /api/products/%E0 gibi çözülemeyen adresler
    apiError = new ApiError(400, 'BAD_REQUEST', 'Adres geçersiz karakter içeriyor.')
  } else {
    console.error(error)
    apiError = new ApiError(500, 'INTERNAL_ERROR', 'Beklenmeyen bir hata oluştu.')
  }

  const body: ApiErrorResponse = {
    error: { code: apiError.code, message: apiError.message, details: apiError.details },
  }
  res.status(apiError.status).json(body)
}
