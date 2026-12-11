import { execFileSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'

// Keep synthetic playback media out of the production public directory.
const dir = 'build/fixtures/media'
mkdirSync(dir, { recursive: true })
execFileSync('ffmpeg', [
  '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'color=c=steelblue:s=640x360:r=24:d=2',
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${dir}/stratosphere.mp4`,
  '-frames:v', '1', `${dir}/stratosphere-poster.png`,
])
