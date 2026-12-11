import { existsSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(() => {
  const media = (name: string) => existsSync(`public/media/${name}`) ? `/media/${name}` : null

  return {
    plugins: [react()],
    define: {
      __FILM__: JSON.stringify({
        src: media('stratosphere.mp4'),
        poster: media('stratosphere-poster.png'),
      }),
    },
  }
})
