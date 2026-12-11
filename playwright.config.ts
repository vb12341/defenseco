import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  outputDir: 'build/test-results',
  use: { channel: 'chrome', baseURL: 'http://127.0.0.1:4174' },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    {
      name: 'mobile',
      use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
    },
  ],
  webServer: {
    command: [
      'node tests/fixtures.mjs',
      'vite build --mode test --outDir build/test-site',
      'vite preview --mode test --outDir build/test-site --host 127.0.0.1 --port 4174 --strictPort',
    ].join(' && '),
    url: 'http://127.0.0.1:4174',
  },
})
