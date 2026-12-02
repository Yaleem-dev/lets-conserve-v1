/* Abstract, stained-glass style nature art.
   Bold dark outlines and saturated painted segments, drawn as plain SVG.
   No photos, no filters, no gradients. Each picture is seeded from the card
   text, so no two cards can ever show the same composition. */

const INK = '#16241c'

const PALETTES = {
  water: ['#0a5c8a', '#1487bd', '#37b6d9', '#8fd8e8', '#0e3f63', '#e9f6fa'],
  forest: ['#1d5c37', '#2f8a52', '#6fbf83', '#b3dd9f', '#123d2a', '#f0f7e4'],
  earth: ['#8a4b1e', '#c47a2c', '#e0a94f', '#6d3a17', '#f0c97a', '#fdf1d8'],
  sun: ['#c1440e', '#e8761c', '#f2a63c', '#f7c948', '#8f2d0a', '#fdeccb'],
  sky: ['#2a4f8a', '#4d7fc4', '#8ab6e0', '#cfe3f5', '#1b3559', '#eaf3fb'],
  ice: ['#1f5f7a', '#3d90a8', '#8fd0dd', '#d8eef2', '#123f52', '#e9f6f8'],
  coral: ['#b23a48', '#e0716f', '#f2a6a0', '#7a1f2b', '#f4c7a1', '#fbe7e4'],
  mountain: ['#4a3a6b', '#7a5fa0', '#a890c9', '#2f2a4a', '#d9c7e8', '#f2ecfa'],
  bloom: ['#8a2f6b', '#c7518f', '#ef92b7', '#5e1c48', '#f7c8dc', '#fbeaf2'],
}

const ALIAS = {
  ocean: 'water', river: 'water', tide: 'water', water: 'water', wave: 'water',
  forest: 'forest', forests: 'forest', nature: 'forest', garden: 'forest', leaf: 'forest',
  climate: 'sun', energy: 'sun', heat: 'sun', sun: 'sun',
  air: 'sky', geography: 'sky', sky: 'sky', place: 'sky',
  transport: 'ice', ice: 'ice',
  waste: 'earth', circular: 'earth', community: 'earth', soil: 'earth', earth: 'earth',
  coral: 'coral', mountain: 'mountain', bloom: 'bloom',
}

const KEYS = Object.keys(PALETTES)

function hash32(input) {
  let h = 2166136261
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function makeRng(seed) {
  let s = seed >>> 0
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    return s / 4294967296
  }
}

function basePalette(theme) {
  const t = String(theme || '').toLowerCase()
  return PALETTES[ALIAS[t] || t] || PALETTES.forest
}

/* ------------------------------- card art ------------------------------- */

export function AbstractArt({ seed = 'leaf', theme = 'forest', className = '' }) {
  const text = String(seed || 'leaf')
  const h = hash32(`${text}|${theme}`)
  const r = makeRng(h)
  const main = basePalette(theme)
  /* A second palette keeps neighbouring cards from looking like a set. */
  const second = PALETTES[KEYS[(h >>> 7) % KEYS.length]] || main
  const pool = [...main, ...second]
  const pick = () => pool[Math.floor(r() * pool.length)]
  const mode = h % 4

  const bands = mode === 0 || mode === 3
    ? Array.from({ length: 4 }, (_, i) => {
        const y = 3 + i * 18 + r() * 6
        const hgt = 12 + r() * 14
        const dip = 12 + r() * 26
        return { y, hgt, dip, fill: pick() }
      })
    : []

  const shards = mode === 2
    ? Array.from({ length: 6 }, (_, i) => {
        const x = -10 + i * 22 + r() * 8
        const y = r() * 60
        return { d: `M${x.toFixed(1)} ${(y + 34).toFixed(1)} L${(x + 26).toFixed(1)} ${(y - 6).toFixed(1)} L${(x + 30).toFixed(1)} ${(y + 40).toFixed(1)} Z`, fill: pick() }
      })
    : []

  const rings = mode === 1
    ? Array.from({ length: 5 }, (_, i) => ({
        cx: 18 + i * 22 + r() * 6,
        cy: 40 + (i % 2 ? -12 : 12),
        rad: 16 + r() * 14,
        fill: pick(),
      }))
    : []

  const petals = mode === 3
    ? Array.from({ length: 3 }, (_, i) => ({
        cx: 26 + i * 34 + r() * 8,
        cy: 40 + (i % 2 ? 10 : -8),
        rx: 20 + r() * 10,
        ry: 11 + r() * 7,
        rot: -70 + r() * 140,
        fill: pick(),
      }))
    : []

  const blobs = Array.from({ length: 4 }, () => ({
    cx: 8 + r() * 104,
    cy: 6 + r() * 68,
    rx: 8 + r() * 20,
    ry: 5 + r() * 14,
    rot: -70 + r() * 140,
    fill: pick(),
  }))

  const dots = Array.from({ length: 3 }, () => ({
    cx: 10 + r() * 100,
    cy: 8 + r() * 64,
    rad: 2.2 + r() * 3.4,
    fill: pick(),
  }))

  return (
    <svg
      viewBox="0 0 120 80"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      strokeLinejoin="round"
    >
      <rect width="120" height="80" fill={main[0]} />
      {bands.map((b, i) => (
        <path
          key={`b${i}`}
          d={`M0 ${b.y.toFixed(1)} Q 30 ${(b.y - b.dip).toFixed(1)} 60 ${b.y.toFixed(1)} T 120 ${b.y.toFixed(1)} L120 ${(b.y + b.hgt).toFixed(1)} Q 90 ${(b.y + b.hgt - b.dip).toFixed(1)} 60 ${(b.y + b.hgt).toFixed(1)} T 0 ${(b.y + b.hgt).toFixed(1)} Z`}
          fill={b.fill}
          stroke={INK}
          strokeWidth="2.6"
        />
      ))}
      {rings.map((c, i) => (
        <circle
          key={`r${i}`}
          cx={c.cx.toFixed(1)}
          cy={c.cy.toFixed(1)}
          r={c.rad.toFixed(1)}
          fill={c.fill}
          stroke={INK}
          strokeWidth="2.5"
        />
      ))}
      {shards.map((s, i) => (
        <path key={`s${i}`} d={s.d} fill={s.fill} stroke={INK} strokeWidth="2.5" />
      ))}
      {petals.map((e, i) => (
        <ellipse
          key={`p${i}`}
          cx={e.cx.toFixed(1)}
          cy={e.cy.toFixed(1)}
          rx={e.rx.toFixed(1)}
          ry={e.ry.toFixed(1)}
          transform={`rotate(${e.rot.toFixed(1)} ${e.cx.toFixed(1)} ${e.cy.toFixed(1)})`}
          fill={e.fill}
          stroke={INK}
          strokeWidth="2.5"
        />
      ))}
      {blobs.map((e, i) => (
        <ellipse
          key={`e${i}`}
          cx={e.cx.toFixed(1)}
          cy={e.cy.toFixed(1)}
          rx={e.rx.toFixed(1)}
          ry={e.ry.toFixed(1)}
          transform={`rotate(${e.rot.toFixed(1)} ${e.cx.toFixed(1)} ${e.cy.toFixed(1)})`}
          fill={e.fill}
          stroke={INK}
          strokeWidth="2.2"
        />
      ))}
      {dots.map((d, i) => (
        <circle key={`d${i}`} cx={d.cx.toFixed(1)} cy={d.cy.toFixed(1)} r={d.rad.toFixed(1)} fill={d.fill} stroke={INK} strokeWidth="1.8" />
      ))}
    </svg>
  )
}

/* ------------------------------ section art ------------------------------
   The homepage keeps its people-on-hills scene. Every other section gets the
   same drawn language with a different subject: mountains, water, the Earth,
   or rock strata. No people, no green foliage in these four.
------------------------------------------------------------------------- */

const INKD = '#16241c'

const BANNERS = {
  ridge: (
    <>
      <rect width="1000" height="300" fill="#f2ecfa" />
      <circle cx="812" cy="70" r="42" fill="#f2a63c" stroke={INKD} strokeWidth="3" />
      <path d="M0 216 L168 92 L296 192 L432 58 L566 200 L702 112 L836 206 L1000 118 L1000 300 L0 300 Z" fill="#a890c9" stroke={INKD} strokeWidth="3.2" />
      <path d="M0 252 L152 152 L282 242 L452 142 L622 252 L762 172 L902 250 L1000 192 L1000 300 L0 300 Z" fill="#7a5fa0" stroke={INKD} strokeWidth="3.2" />
      <path d="M0 284 L204 212 L404 284 L604 218 L824 284 L1000 232 L1000 300 L0 300 Z" fill="#4a3a6b" stroke={INKD} strokeWidth="3.2" />
      <path d="M432 58 L470 100 L398 106 Z" fill="#fbf8ff" stroke={INKD} strokeWidth="2.6" />
      <path d="M168 92 L192 120 L146 124 Z" fill="#fbf8ff" stroke={INKD} strokeWidth="2.6" />
      <path d="M702 112 L722 138 L680 140 Z" fill="#fbf8ff" stroke={INKD} strokeWidth="2.4" />
      <path d="M64 268 q26-14 52 0 t52 0" fill="none" stroke="#2f2a4a" strokeWidth="2.4" />
    </>
  ),
  tide: (
    <>
      <rect width="1000" height="300" fill="#dff1f8" />
      <circle cx="168" cy="68" r="38" fill="#f7c948" stroke={INKD} strokeWidth="3" />
      <path d="M0 150 Q130 116 260 150 T520 150 T780 150 T1000 150 L1000 300 L0 300 Z" fill="#8fd8e8" stroke={INKD} strokeWidth="3.2" />
      <path d="M0 196 Q134 164 268 196 T536 196 T804 196 T1000 196 L1000 300 L0 300 Z" fill="#37b6d9" stroke={INKD} strokeWidth="3.2" />
      <path d="M0 240 Q142 208 284 240 T568 240 T852 240 T1000 240 L1000 300 L0 300 Z" fill="#1487bd" stroke={INKD} strokeWidth="3.2" />
      <path d="M0 276 Q160 248 320 276 T640 276 T1000 276 L1000 300 L0 300 Z" fill="#0a5c8a" stroke={INKD} strokeWidth="3.2" />
      <path d="M120 168 q22-12 44 0 M420 210 q22-12 44 0 M740 254 q22-12 44 0" fill="none" stroke="#f2fbfd" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  orbit: (
    <>
      <rect width="1000" height="300" fill="#121a2b" />
      <circle cx="120" cy="60" r="3" fill="#f7c948" />
      <circle cx="238" cy="36" r="2.4" fill="#cfe3f5" />
      <circle cx="880" cy="52" r="3" fill="#f7c948" />
      <circle cx="944" cy="120" r="2.4" fill="#cfe3f5" />
      <circle cx="70" cy="196" r="2.6" fill="#cfe3f5" />
      <circle cx="500" cy="158" r="116" fill="#1d6fa8" stroke="#0b1220" strokeWidth="3.4" />
      <path d="M416 96 q46-26 92-8 q30 12 8 40 q-34 26-74 8 q-34-16-26-40 Z" fill="#4f9e6d" stroke="#0b1220" strokeWidth="2.8" />
      <path d="M512 186 q44-14 74 12 q22 22-10 36 q-40 16-70-10 q-22-20 6-38 Z" fill="#a8d5a2" stroke="#0b1220" strokeWidth="2.8" />
      <path d="M410 186 q26-8 40 10 q10 16-12 24 q-28 8-38-12 q-6-14 10-22 Z" fill="#2f8a52" stroke="#0b1220" strokeWidth="2.6" />
      <ellipse cx="500" cy="158" rx="172" ry="52" transform="rotate(-18 500 158)" fill="none" stroke="#8ab6e0" strokeWidth="2.6" opacity="0.8" />
      <path d="M392 140 q108-40 218-6" fill="none" stroke="#f2fbfd" strokeWidth="3" opacity="0.5" strokeLinecap="round" />
    </>
  ),
  canyon: (
    <>
      <rect width="1000" height="300" fill="#fdf1d8" />
      <circle cx="230" cy="72" r="40" fill="#f2a63c" stroke={INKD} strokeWidth="3" />
      <path d="M0 176 Q160 148 320 176 T640 176 T1000 176 L1000 300 L0 300 Z" fill="#f0c97a" stroke={INKD} strokeWidth="3.2" />
      <path d="M0 206 Q180 180 360 206 T720 206 T1000 206 L1000 300 L0 300 Z" fill="#e0a94f" stroke={INKD} strokeWidth="3.2" />
      <path d="M0 238 Q200 212 400 238 T800 238 T1000 238 L1000 300 L0 300 Z" fill="#c47a2c" stroke={INKD} strokeWidth="3.2" />
      <path d="M0 272 Q220 248 440 272 T880 272 T1000 272 L1000 300 L0 300 Z" fill="#8a4b1e" stroke={INKD} strokeWidth="3.2" />
      <path d="M726 106 h96 l18 68 h-132 Z" fill="#b23a48" stroke={INKD} strokeWidth="3" />
      <path d="M744 106 v-22 h60 v22" fill="#a890c9" stroke={INKD} strokeWidth="2.8" />
      <path d="M96 246 q22 20 44 0 M540 254 q22 20 44 0" fill="none" stroke="#6d3a17" strokeWidth="2.4" />
    </>
  ),
  canopy: (
    <>
      <rect width="1000" height="300" fill="#eff8e2" />
      <path d="M0 186 q96-70 196-26 t196-30 t198 36 t210-34 t200 30 L1000 300 L0 300 Z" fill="#b3dd9f" stroke={INKD} strokeWidth="3" />
      <path d="M120 208 q74-86 158-40 q56 30 22 78 q-56 58-134 22 q-52-26-46-60 Z" fill="#6fbf83" stroke={INKD} strokeWidth="3" />
      <path d="M420 214 q68-92 156-46 q60 32 24 82 q-58 56-136 20 q-54-26-44-56 Z" fill="#2f8a52" stroke={INKD} strokeWidth="3" />
      <path d="M716 206 q70-84 152-38 q58 32 20 78 q-58 54-134 18 q-50-24-38-58 Z" fill="#1d5c37" stroke={INKD} strokeWidth="3" />
      <path d="M186 254 v40 M484 258 v38 M782 250 v44" fill="none" stroke="#6d3a17" strokeWidth="6" strokeLinecap="round" />
      <path d="M186 268 l-26-14 M186 282 l26-14 M484 272 l-28-14 M782 266 l-26-14 M782 282 l26-12" fill="none" stroke="#6d3a17" strokeWidth="3.4" strokeLinecap="round" />
      <ellipse cx="300" cy="120" rx="20" ry="10" transform="rotate(-24 300 120)" fill="#e0716f" stroke={INKD} strokeWidth="2.6" />
      <ellipse cx="640" cy="96" rx="17" ry="9" transform="rotate(18 640 96)" fill="#f2a63c" stroke={INKD} strokeWidth="2.6" />
      <ellipse cx="880" cy="128" rx="15" ry="8" transform="rotate(-12 880 128)" fill="#f7c948" stroke={INKD} strokeWidth="2.4" />
      <path d="M46 250 q26-18 52-4 t52-4" fill="none" stroke="#2f8a52" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M900 268 q30-16 58 0" fill="none" stroke="#2f8a52" strokeWidth="2.6" strokeLinecap="round" />
    </>
  ),
}

const BANNER_FOR = {
  home: 'ridge',
  learn: 'canopy',
  discover: 'tide',
  quest: 'orbit',
  explore: 'canyon',
  'el-nino': 'tide',
  news: 'canyon',
}

export function AbstractBanner({ variant = 'ridge', className = 'h-32 w-full sm:h-36 md:h-44' }) {
  const key = BANNER_FOR[variant] || 'ridge'
  return (
    <svg
      viewBox="0 0 1000 300"
      role="img"
      aria-label="Abstract nature artwork"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      strokeLinejoin="round"
    >
      {BANNERS[key]}
    </svg>
  )
}

export default AbstractArt
