import { useEffect, useState } from 'react'

/* A one-per-session opening: the globe sits centred, then the two halves part
   outward like an iris while a soft green portal grows behind them and the
   sheet fades, revealing Home. Pure CSS and SVG, no video, no image files.
   The flag is set in the state initialiser, which runs before the first paint,
   so a reload or a return to Home never shows it twice. */
const KEY = 'lc:intro:v1'
const TOTAL = 1750
const FADE_AT = 1080

function Globe() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="lcGlobeFill" cx="36%" cy="28%" r="78%">
          <stop offset="0%" stopColor="#f4fbe6" />
          <stop offset="100%" stopColor="#cfe8b0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="74" fill="url(#lcGlobeFill)" stroke="#1d5fa8" strokeWidth="2.6" />
      <g stroke="#1d5fa8" strokeWidth="0.85" opacity="0.3" fill="none">
        <ellipse cx="100" cy="100" rx="74" ry="29" />
        <ellipse cx="100" cy="100" rx="74" ry="54" />
        <ellipse cx="100" cy="100" rx="29" ry="74" />
        <ellipse cx="100" cy="100" rx="54" ry="74" />
      </g>
      <g fill="#2f8a52">
        <path d="M55 60c9-7 22-8 28-2 5 5 2 11-3 14-5 3-3 8-8 10-7 3-15 0-18-5-3-6-2-14 1-17z" />
        <path d="M78 96c8-3 17 1 18 8 1 8-4 16-9 22-4 5-6 12-12 11-6-1-7-9-6-16 1-9 1-21 9-25z" />
        <path d="M116 64c11-4 24-1 29 5 4 5 0 10-5 12-7 2-15 0-20-4-5-4-8-11-4-13z" />
        <path d="M126 90c10-1 19 5 20 13 2 9-4 18-11 21-6 3-11-3-13-11-2-9-3-22 4-23z" />
      </g>
      <g>
        <circle cx="100" cy="26" r="3.4" fill="#f2a63c" />
        <circle cx="172" cy="118" r="2.6" fill="#5f9c33" />
        <circle cx="28" cy="132" r="2.2" fill="#1d5fa8" />
      </g>
      <circle cx="100" cy="100" r="88" fill="none" stroke="#5f9c33" strokeWidth="1.1" opacity="0.5" strokeDasharray="3 8" />
    </svg>
  )
}

export default function IntroSplash() {
  const [active, setActive] = useState(() => {
    try {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
      if (sessionStorage.getItem(KEY)) return false
      sessionStorage.setItem(KEY, '1')
      return true
    } catch {
      return false
    }
  })
  const [fading, setFading] = useState(false)

  useEffect(() => {
    if (!active) return
    const t1 = setTimeout(() => setFading(true), FADE_AT)
    const t2 = setTimeout(() => setActive(false), TOTAL)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [active])

  if (!active) return null

  return (
    <div
      aria-hidden="true"
      className={`lc-splash fixed inset-0 z-[120] grid place-items-center overflow-hidden ${fading ? 'lc-splash--out' : ''}`}
    >
      <style>{`
        .lc-splash {
          background: radial-gradient(circle at 50% 44%, var(--color-hero) 0%, var(--color-page) 62%, var(--color-page) 100%);
          animation: lcSheet 1750ms cubic-bezier(.4,0,.2,1) forwards;
          will-change: opacity;
        }
        .lc-splash--out { pointer-events: none; }
        .lc-stage { position: relative; width: 176px; height: 176px; }
        .lc-portal {
          position: absolute; inset: 0; border-radius: 9999px;
          background: radial-gradient(circle, #f8fdf0 0%, #dff2c2 42%, rgba(238,249,220,0) 74%);
          animation: lcPortal 1750ms cubic-bezier(.22,.61,.24,1) forwards;
        }
        .lc-half {
          position: absolute; top: 0; height: 176px; width: 88px; overflow: hidden;
          animation-duration: 1750ms; animation-timing-function: cubic-bezier(.34,.02,.2,1); animation-fill-mode: forwards;
        }
        .lc-half > svg { position: absolute; top: 0; width: 176px; height: 176px; }
        .lc-half--l { left: 0; animation-name: lcPartL; }
        .lc-half--l > svg { left: 0; }
        .lc-half--r { right: 0; animation-name: lcPartR; }
        .lc-half--r > svg { right: 0; }
        .lc-glow { position: absolute; inset: -14px; border-radius: 9999px; box-shadow: 0 0 0 1px rgba(95,156,51,.35), 0 0 44px rgba(95,156,51,.28); }
        @keyframes lcSheet {
          0%, 52% { opacity: 1; }
          100% { opacity: 0; }
        }
        @keyframes lcPortal {
          0% { transform: scale(.35); opacity: .9; }
          55% { transform: scale(3.6); opacity: .7; }
          100% { transform: scale(13); opacity: 0; }
        }
        @keyframes lcPartL {
          0% { transform: translateX(0) rotate(0deg); opacity: 1; }
          40% { transform: translateX(0) rotate(0deg); opacity: 1; }
          100% { transform: translateX(-86%) rotate(-10deg); opacity: 0; }
        }
        @keyframes lcPartR {
          0% { transform: translateX(0) rotate(0deg); opacity: 1; }
          40% { transform: translateX(0) rotate(0deg); opacity: 1; }
          100% { transform: translateX(86%) rotate(10deg); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .lc-splash, .lc-portal, .lc-half { animation: none !important; opacity: 0 !important; }
        }
      `}</style>
      <div className="lc-stage">
        <div className="lc-portal" />
        <div className="lc-half lc-half--l">
          <div className="lc-glow" />
          <Globe />
        </div>
        <div className="lc-half lc-half--r">
          <Globe />
        </div>
      </div>
    </div>
  )
}
