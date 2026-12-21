import { defineConfig } from 'vitest/config'

// Firestore güvenlik kuralı testleri; emülatör açıkken çalışır (npm run test:rules).
export default defineConfig({
  test: { include: ['tests/rules/**/*.test.ts'], testTimeout: 20_000, fileParallelism: false },
})
