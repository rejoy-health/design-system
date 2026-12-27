import { defineConfig } from 'vitest/config'

export default defineConfig({
  define: {
    'process.env.TAMAGUI_TARGET': JSON.stringify('web'),
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
})
