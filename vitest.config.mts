import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    globals: true,
    coverage: {
      enabled: true,
      include: ['src/**'],
      provider: 'v8',
      reporter: ['lcov', 'json', 'text'],
    },
  },
})
