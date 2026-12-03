import { useEffect, useRef, useState } from 'react'
import { useT } from '../i18n.jsx'

/* YouTube will not start a video with sound until the browser trusts the page,
   so this asks for the loud start once, keeps the picture moving quietly if it
   is refused, and never touches the volume again on its own.

   Why that matters: calling unMute() on an autoplaying player without a genuine
   user activation inside the frame makes Chrome pause the video. A phone scroll
   begins with a touchstart, and a trackpad scroll begins with a wheel event, so
   any "unmute on gesture" listener that includes those fires on every scroll and
   silently stops the picture. Sound is therefore only ever turned on by a real
   click on the button (or the player's own speaker icon), and a passive scroll
   watchdog does the one thing that is always allowed: keep a muted player
   playing. */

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

const PLAYING = [1, 3] // playing, buffering
const ENDED = 0

export default function VideoPlayer({ videoId, start = 0, title, caption }) {
  const t = useT()
  const host = useRef(null)
  const wrap = useRef(null)
  const player = useRef(null)
  const settled = useRef(false)
  const [status, setStatus] = useState('loading') // loading | loud | muted | unsupported
  const [playing, setPlaying] = useState(false)

  const mark = (key, value) => {
    if (wrap.current) wrap.current.dataset[key] = value
  }

  useEffect(() => {
    let live = true
    let settle
    let clock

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

            clock = window.setInterval(() => {
              try {
                mark('playerTime', p.getCurrentTime().toFixed(1))
                mark('playerMuted', p.isMuted() ? '1' : '0')
              } catch {
                /* player torn down between ticks */
              }
            }, 1000)

            /* One loud attempt, and only while the page is still untouched. If
               the visitor arrived from a click on another page, the browser may
               already trust us and hand over sound immediately. */
            let trusted = false
            try {
              trusted = Boolean(navigator.userActivation?.isActive)
            } catch {
              trusted = false
            }
            try {
              if (trusted) {
                p.unMute()
                p.setVolume(100)
              }
              p.playVideo()
            } catch {
              /* the settle step decides what happens next */
            }

            settle = window.setTimeout(() => {
              if (!live) return
              let muted = true
              let running = false
              try {
                muted = p.isMuted()
                running = PLAYING.includes(p.getPlayerState())
              } catch {
                muted = true
              }
              settled.current = true
              if (muted || !running) {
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
            }, 1400)
          },
          onStateChange: (event) => {
            if (!live) return
            setPlaying(event.data === 1)
            mark('playerState', String(event.data))
          },
        },
      })
    })

    return () => {
      live = false
      if (settle) window.clearTimeout(settle)
      if (clock) window.clearInterval(clock)
      try {
        player.current?.destroy?.()
      } catch {
        /* already gone */
      }
    }
  }, [videoId, start])

  /* The scroll watchdog. It waits for the scrolling to pause, then checks the
     picture. If the browser (or an accidental volume change) stopped it, the
     player is put back into muted playback, which needs no permission. Volume is
     never modified here. */
  useEffect(() => {
    let timer
    const onScroll = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        if (!settled.current) return
        const p = player.current
        if (!p || typeof p.getPlayerState !== 'function') return
        let code = -1
        try {
          code = p.getPlayerState()
        } catch {
          return
        }
        if (code === ENDED) return
        if (!PLAYING.includes(code)) {
          try {
            p.mute()
            p.playVideo()
          } catch {
            /* give up quietly */
          }
          setStatus('muted')
        }
      }, 450)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  /* A real click is the only thing that can turn sound on. If the browser still
     refuses, the picture is put back into muted playback instead of freezing. */
  const turnSoundOn = () => {
    const p = player.current
    if (!p) return
    const previous = Number(wrap.current?.dataset.playerUnlocks || '0') + 1
    mark('playerUnlocks', String(previous))
    try {
      p.unMute()
      p.setVolume(100)
      p.playVideo()
    } catch {
      return
    }
    window.setTimeout(() => {
      let code = -1
      try {
        code = p.getPlayerState()
      } catch {
        return
      }
      if (PLAYING.includes(code)) {
        setStatus('loud')
        return
      }
      try {
        p.playVideo()
      } catch {
        /* fall through */
      }
      window.setTimeout(() => {
        let again = -1
        try {
          again = p.getPlayerState()
        } catch {
          return
        }
        if (PLAYING.includes(again)) setStatus('loud')
        else {
          try {
            p.mute()
            p.playVideo()
          } catch {
            /* nothing else to try */
          }
          setStatus('muted')
        }
      }, 900)
    }, 800)
  }

  return (
    <div
      ref={wrap}
      data-player-status={status}
      data-player-playing={playing ? '1' : '0'}
      data-player-time="0"
      data-player-muted="1"
      data-player-unlocks="0"
    >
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
