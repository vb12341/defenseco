import { expect, test } from '@playwright/test'

test('autoplays inline, loops, pauses, seeks and goes fullscreen', async ({ page }) => {
  await page.goto('/')
  const film = page.locator('video')
  const pause = page.getByRole('button', { name: 'Pause film' })
  await expect(pause).toBeVisible()
  await expect(film).toHaveJSProperty('muted', true)
  await expect(film).toHaveJSProperty('playsInline', true)
  await expect(film).toHaveJSProperty('loop', true)
  await expect(film).toHaveJSProperty('duration', 12)
  await expect(film).toHaveJSProperty('videoWidth', 1920)
  await expect(film).toHaveJSProperty('videoHeight', 1080)
  await expect(film).toHaveAttribute('src', '/media/stratosphere.mp4')
  await expect(film).toHaveAttribute('poster', '/media/stratosphere-poster.png')
  await expect(page.getByRole('button', { name: 'Enter fullscreen' })).toBeInViewport({ ratio: 1 })
  await page.evaluate(() => document.fonts.ready)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(page.viewportSize()!.width)
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(page.viewportSize()!.height)
  expect(await page.evaluate(() => Array.from(document.images).every(img => img.naturalWidth > 0))).toBe(true)

  // Watch the decoded clip wrap without an explicit seek or playback restart.
  await page.waitForFunction(() => document.querySelector('video')!.currentTime > 11.5)
  await page.waitForFunction(() => document.querySelector('video')!.currentTime < 0.6)
  await pause.click()
  await expect(film).toHaveJSProperty('paused', true)
  const slider = page.getByRole('slider')
  await slider.press('End')
  await slider.press('ArrowLeft')
  await expect(slider).toHaveValue('11.9')
  await page.getByRole('button', { name: 'Play film' }).click()
  await expect(pause).toBeVisible()
  await page.getByRole('button', { name: 'Enter fullscreen' }).click()
  await expect.poll(() => page.evaluate(() => document.fullscreenElement?.tagName)).toBe('FIGURE')
  await expect(film).toHaveCSS('object-fit', 'contain')
  await page.getByRole('button', { name: 'Exit fullscreen' }).click()
  await expect.poll(() => page.evaluate(() => document.fullscreenElement)).toBeNull()
})

test('keeps the subject in frame after scrubbing across each cut', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Pause film' }).click()
  const film = page.locator('video')
  // Horizontal bounds in the source, sampled at the start and end of each shot.
  for (const [frame, left, right] of [
    [0, .49, .79], [59, .41, .76],
    [60, .78, 1], [131, .28, .74],
    [132, .27, .40], [215, .40, .58],
    [216, .57, .84], [287, .49, .79],
  ]) {
    await film.evaluate((video: HTMLVideoElement, index) => {
      video.currentTime = (index + .1) / 24
    }, frame)
    await expect.poll(() => film.evaluate((video: HTMLVideoElement, [start, end]) => {
      const x = parseFloat(getComputedStyle(video).objectPosition) / 100
      const fraction = video.clientWidth / (video.clientHeight * 16 / 9)
      const offset = (1 - fraction) * x
      return !video.seeking && start >= offset - .001 && end <= offset + fraction + .001
    }, [left, right]), { message: `Subject at frame ${frame}` }).toBe(true)
  }
})

test('reduced motion requires explicit play and honors preference changes', async ({ page }) => {
  const requests: string[] = []
  page.on('request', request => requests.push(request.url()))
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const film = page.locator('video')
  await expect(film).toHaveJSProperty('autoplay', false)
  await expect(film).toHaveJSProperty('paused', true)
  await expect(film).toHaveJSProperty('preload', 'none')
  expect(requests.some(url => url.endsWith('/media/stratosphere-poster.png'))).toBe(true)
  expect(requests.some(url => url.endsWith('.mp4'))).toBe(false)
  const framing = await film.evaluate(element => {
    const { clientWidth: width, clientHeight: height } = element
    const scale = Math.max(width / 1920, height / 1080)
    const [x, y] = getComputedStyle(element).objectPosition.split(' ').map(v => parseFloat(v) / 100)
    const left = (1920 * scale - width) * x
    const top = (1080 * scale - height) * y
    // Outer edges of the balloon and gondola in the supplied 1920 × 1080 still.
    return Math.min(938 * scale - left, 98 * scale - top,
      width + left - 1515 * scale, height + top - 962 * scale)
  })
  expect(framing).toBeGreaterThan(10)
  await page.getByRole('button', { name: 'Play film' }).press('Enter')
  await expect(page.getByRole('button', { name: 'Pause film' })).toBeVisible()
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.reload()
  await expect(film).toHaveJSProperty('paused', false)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(film).toHaveJSProperty('paused', true)
  await expect(film).toHaveJSProperty('autoplay', false)
})

test('keeps a still and usable company details when the film fails', async ({ page }) => {
  await page.route('**/media/stratosphere.mp4', route => route.abort())
  await page.goto('/')
  await expect(page.getByText('Film unavailable')).toBeVisible()
  await expect(page.getByAltText(/DefenseCo balloon/)).toHaveJSProperty('naturalWidth', 1920)
  await expect(page.getByRole('slider')).toHaveCount(0)
  const company = page.getByRole('button', { name: 'Company' })
  await company.click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(company).toBeFocused()
})
