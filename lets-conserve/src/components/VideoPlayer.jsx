import { useEffect, useRef, useState } from 'react'
import { useT } from '../i18n.jsx'

/* YouTube refuses to autoplay with sound until a visitor has interacted with the
   page, so this tries the loud version first, keeps the video playing muted if
   the browser says no, and turns the sound on at the first tap, key press or
   scroll. Nothing here can override the browser rule; it only reacts to it. */

const API_SRC = 'https://www.youtube.com/iframe_api'
let apiPromise = null

function loadApi() {
  if (typeof window === 'undefined') return Promise.resolve(null)
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT)
  if (apiPromise) return apiPromise

  apiPromise = new Promise((resolve) => {
    const prior = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prior === 'function') prior()
      resolve(window.YT)
    }
    if (!document.querySelector(`script[src="${API_SRC}"]`)) {
      const tag = document.createElement('script')
      tag.src = API_SRC
      tag.async = true
      document.head.appendChild(tag)
    }
  })
  return apiPromise
}

export default function VideoPlayer({
  videoId,
  start = 0,
  title,
  caption,
}) {
  const t = useT()
  const host = useRef(null)
  const player = useRef(null)
  const [status, setStatus] = useState('loading') // loading | loud | muted | unsupported
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    let live = true
    let settle

    loadApi().then((YT) => {
      if (!live || !YT || !host.current) {
        if (live) setStatus('unsupported')
        return
      }
      player.current = new YT.Player(host.current, {
        videoId,
        host: 'https://www.youtube-nocookie.com',
        playerVars: {
          start,
          autoplay: 1,
          mute: 0,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          enablejsapi: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            const p = event.target
            try {
              p.unMute()
              p.setVolume(100)
              p.playVideo()
            } catch {
              /* the browser will decide below */
            }
            /* Give the browser a moment to accept or refuse the loud start. */
            settle = window.setTimeout(() => {
              if (!live) return
              let muted = true
              let running = false
              try {
                muted = p.isMuted()
                const code = p.getPlayerState()
                running = code === 1 || code === 3
              } catch {
                muted = true
              }
              if (muted || !running) {
                /* Sound was refused, or the loud start left the picture paused.
                   Either way keep it moving quietly rather than stuck. */
                try {
                  p.mute()
                  p.playVideo()
                } catch {
                  /* nothing else to try */
                }
                setStatus('muted')
              } else {
                setStatus('loud')
              }
            }, 1200)
          },
          onStateChange: (event) => {
            if (!live) return
            setPlaying(event.data === 1)
          },
        },
      })
    })

    return () => {
      live = false
      if (settle) window.clearTimeout(settle)
      try {
        player.current?.destroy?.()
      } catch {
        /* already gone */
      }
    }
  }, [videoId, start])

  /* The first real gesture anywhere on the page unlocks sound for good. */
  useEffect(() => {
    if (status !== 'muted') return
    const events = ['pointerdown', 'touchstart', 'keydown', 'wheel', 'scroll']
    const unlock = () => {
      const p = player.current
      if (!p) return
      try {
        p.unMute()
        p.setVolume(100)
        p.playVideo()
        setStatus('loud')
      } catch {
        /* leave the sound off rather than throwing */
      }
    }
    events.forEach((e) => window.addEventListener(e, unlock, { once: true, passive: true }))
    return () => events.forEach((e) => window.removeEventListener(e, unlock))
  }, [status])

  const turnSoundOn = () => {
    const p = player.current
    if (!p) return
    try {
      p.unMute()
      p.setVolume(100)
      p.playVideo()
      setStatus('loud')
    } catch {
      /* keep the muted stream */
    }
  }

  return (
    <div data-player-status={status} data-player-playing={playing ? '1' : '0'}>
      <div className="relative aspect-video w-full overflow-hidden bg-chalk">
        <div ref={host} className="absolute inset-0 h-full w-full" title={title} />
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[0.75rem] font-semibold text-ink-soft">
          {caption}
          {status === 'loud' && <span className="font-normal text-slate"> · {t('video.soundOn')}</span>}
          {status === 'muted' && <span className="font-normal text-slate"> · {t('video.mutedNote')}</span>}
        </p>
        {status === 'muted' && (
          <button
            type="button"
            onClick={turnSoundOn}
            className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-leaf-edge bg-leaf px-3 py-1.5 text-[0.75rem] font-bold text-green-deep transition-colors hover:bg-leaf-2"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 9.5h3.4L12 5.5v13l-4.6-4H4z" />
              <path d="M16 9.2a4 4 0 0 1 0 5.6M18.6 6.6a7.6 7.6 0 0 1 0 10.8" />
            </svg>
            {t('video.soundButton')}
          </button>
        )}
      </div>
    </div>
  )
}
