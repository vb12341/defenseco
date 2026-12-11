import { existsSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => {
  const publicDir = mode === 'test' ? 'build/fixtures' : 'public'
  const media = (name: string) => existsSync(`${publicDir}/media/${name}`) ? `/media/${name}` : null

  return {
    plugins: [react()],
    publicDir,
    define: {
      __FILM__: JSON.stringify({
        src: media('stratosphere.mp4'),
        poster: media('stratosphere-poster.png'),
      }),
    },
  }
})
