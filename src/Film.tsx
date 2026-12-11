import { useEffect, useRef, useState } from 'react'
import gantry from './assets/gantry.png'

declare const __FILM__: { src: string | null; poster: string | null }

type MobileVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void }

function time(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`
}

// Focal points in the 24 fps master. The close-up pans from the right edge.
function frameFilm(player: HTMLVideoElement, seconds: number) {
  const frame = Math.round(seconds * 24)
  let x = 73
  if (frame >= 60 && frame < 132) {
    x = 100 - Math.max(0, frame - 94) * 48 / 37
  } else if (frame >= 132 && frame < 216) {
    x = 36
  }
  player.style.setProperty('--focus-x', `${x}%`)
}

export function Film() {
  const stage = useRef<HTMLElement>(null)
  const video = useRef<MobileVideo>(null)
  const [motion] = useState(() => matchMedia('(prefers-reduced-motion: reduce)'))
  const [autoplay, setAutoplay] = useState(!motion.matches)
  const [playing, setPlaying] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [failed, setFailed] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [duration, setDuration] = useState(0)
  const [message, setMessage] = useState('')
  const poster = __FILM__.poster ?? gantry

  useEffect(() => {
    const player = video.current
    if (!player || failed) return
    if (!player.requestVideoFrameCallback) {
      const update = () => frameFilm(player, player.currentTime)
      player.addEventListener('timeupdate', update)
      return () => player.removeEventListener('timeupdate', update)
    }
    const update: VideoFrameRequestCallback = (_, { mediaTime }) => {
      frameFilm(player, mediaTime)
      callback = player.requestVideoFrameCallback(update)
    }
    let callback = player.requestVideoFrameCallback(update)
    return () => player.cancelVideoFrameCallback(callback)
  }, [failed])

  useEffect(() => {
    function onMotionChange() {
      if (motion.matches) {
        // Switching back must not undo a deliberate pause.
        setAutoplay(false)
        video.current?.pause()
      }
    }
    const onFullscreen = () => setFullscreen(document.fullscreenElement === stage.current)
    motion.addEventListener('change', onMotionChange)
    document.addEventListener('fullscreenchange', onFullscreen)
    return () => {
      motion.removeEventListener('change', onMotionChange)
      document.removeEventListener('fullscreenchange', onFullscreen)
    }
  }, [motion])

  async function togglePlayback() {
    const player = video.current
    if (!player) return
    setMessage('')
    if (!player.paused) return player.pause()
    try {
      await player.play()
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) {
        setMessage('Playback unavailable')
      }
    }
  }

  async function toggleFullscreen() {
    setMessage('')
    try {
      if (fullscreen) await document.exitFullscreen()
      else if (document.fullscreenEnabled) await stage.current?.requestFullscreen()
      else if (video.current?.webkitEnterFullscreen) video.current.webkitEnterFullscreen()
      else setMessage('Fullscreen unavailable')
    } catch {
      setMessage('Fullscreen unavailable')
    }
  }

  if (!__FILM__.src || failed) {
    return (
      <figure>
        <img className="plate" src={poster} width="1920" height="1080" fetchPriority="high"
          alt={__FILM__.poster ? 'A white DefenseCo balloon above a sunlit cloud deck' : 'A sunlit Art Deco gantry under clear blue skies'} />
        <figcaption className="still">
          <span>{__FILM__.poster ? 'Stratosphere' : 'DefenseCo Aerospace'}</span>
          <span>{failed ? 'Film unavailable' : 'El Segundo · Washington, D.C.'}</span>
        </figcaption>
      </figure>
    )
  }

  return (
    <figure ref={stage}>
      <video ref={video} className="plate" aria-label="Stratosphere, a DefenseCo film"
        src={__FILM__.src} poster={poster} width="1920" height="1080"
        muted loop playsInline autoPlay={autoplay} preload={autoplay ? 'metadata' : 'none'}
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
        onDurationChange={({ currentTarget }) => {
          if (Number.isFinite(currentTarget.duration)) setDuration(currentTarget.duration)
        }}
        onTimeUpdate={({ currentTarget }) => setElapsed(currentTarget.currentTime)}
      />
      <figcaption className="controls">
        <button className="play" aria-label={playing ? 'Pause film' : 'Play film'} onClick={togglePlayback}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={playing ? 'M2 1h4v14H2zM10 1h4v14h-4z' : 'M3 1v14l12-7z'} />
          </svg>
        </button>
        <span className="title" role="status">{message || 'Stratosphere'}</span>
        <label className="timeline">
          <input type="range" min="0" max={duration} step="0.1" value={elapsed}
            aria-label="Film position" aria-valuetext={`${time(elapsed)} of ${time(duration)}`}
            disabled={!duration} onChange={event => {
              video.current!.currentTime = event.target.valueAsNumber
              setElapsed(event.target.valueAsNumber)
            }} />
        </label>
        <span className="time">{time(elapsed)}{duration > 0 && ` / ${time(duration)}`}</span>
        <button className="fullscreen" onClick={toggleFullscreen}
          aria-label={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}>
          <span>{fullscreen ? 'Exit' : 'Fullscreen'}</span>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path stroke="currentColor" strokeWidth="2" d={fullscreen
              ? 'M6 0v6H0M12 0v6h6M6 18v-6H0M12 18v-6h6'
              : 'M1 7V1h6M11 1h6v6M1 11v6h6M11 17h6v-6'} />
          </svg>
        </button>
      </figcaption>
    </figure>
  )
}
