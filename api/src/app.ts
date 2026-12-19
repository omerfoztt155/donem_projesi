import cors from 'cors'
import express, { type Express } from 'express'
import { errorHandler, notFoundHandler } from './errors'
import { catalogRouter } from './routes/catalog'
import { homeRouter } from './routes/home'
import { productsRouter } from './routes/products'
import { searchRouter } from './routes/search'

export function createApp(): Express {
  const app = express()
  const origins = (process.env.CORS_ORIGIN ?? 'http://localhost:3000').split(',')

  app.disable('x-powered-by')
  app.use(cors({ origin: origins, methods: ['GET'] }))

  app.use('/api/products', productsRouter)
  app.use('/api/search', searchRouter)
  app.use('/api/home', homeRouter)
  app.use('/api', catalogRouter)

  // Sıra önemli: eşleşen rota yoksa 404, en sonda ortak hata yakalayıcı.
  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}
