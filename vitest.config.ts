import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

// Ön yüzün saf yardımcı fonksiyonları (utils/) için birim testleri.
export default defineConfig({
  resolve: { alias: { '~': fileURLToPath(new URL('.', import.meta.url)) } },
  test: { include: ['tests/unit/**/*.test.ts'] },
})
