import { createApp } from './app'

const port = Number(process.env.API_PORT ?? 3001)

createApp().listen(port, (error) => {
  if (error) {
    console.error(`API başlatılamadı: ${error.message}`)
    process.exit(1)
  }
  console.log(`Koyverse API hazır: http://localhost:${port}/api`)
})
