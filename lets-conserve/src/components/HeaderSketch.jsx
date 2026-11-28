/* Hand-drawn outline header scenes: diverse people in nature.
   Multicolour, thin strokes, no raster photos, no SVG filters. */

const SKIN = ['#8d5524', '#c68642', '#5c3a21', '#e0ac69', '#a1662f', '#6f4423']
const SHIRT = ['#1f7a4d', '#d9711f', '#1d6fa8', '#b23a48', '#6a4c93', '#0f8a8a']
const HAIR = ['#2b2118', '#3d2a1a', '#1b1b1b', '#4a2f1b']
const INK = '#20402f'
const GOLD = '#d99b1d'
const SKY = '#5b93b8'
const LEAF = '#2f7d46'
const LEAF_D = '#215c34'

function Person({ x, y, s = 1, i = 0, pose = 'plant', flip = false }) {
  const skin = SKIN[i % SKIN.length]
  const shirt = SHIRT[i % SHIRT.length]
  const hair = HAIR[i % HAIR.length]
  const g = `${flip ? -s : s} ${s}`
  return (
    <g transform={`translate(${x} ${y}) scale(${g})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-1 -16l-8 20M1 -16l8 20" stroke={INK} strokeWidth="2.6" />
      <path d="M-7 -40h14l2 26h-18z" fill={shirt} stroke={shirt} strokeWidth="1.4" />
      <circle cx="0" cy="-50" r="9" fill={skin} stroke={INK} strokeWidth="1.9" />
      <path d="M-9 -52a9 9 0 0 1 18 0" stroke={hair} strokeWidth="3.4" />
      {pose === 'plant' && (
        <>
          <path d="M-7 -36l-9 12" stroke={skin} strokeWidth="3" />
          <path d="M7 -36l10 12" stroke={skin} strokeWidth="3" />
          <path d="M22 -2v-16" stroke={LEAF_D} strokeWidth="2.2" />
          <path d="M22 -18c-8 0-9-7-9-7 8-1 9 7 9 7zM22 -18c8 0 9-7 9-7-8-1-9 7-9 7z" stroke={LEAF} strokeWidth="1.8" fill="#d8eec2" />
        </>
      )}
      {pose === 'water' && (
        <>
          <path d="M-7 -36l-11 10" stroke={skin} strokeWidth="3" />
          <path d="M7 -36l11 8" stroke={skin} strokeWidth="3" />
          <path d="M16 -30h10v9h-10z" stroke={SKY} strokeWidth="2" fill="#dceef7" />
          <path d="M26 -26h6" stroke={SKY} strokeWidth="2" />
          <path d="M28 -16v4M33 -14v4" stroke={SKY} strokeWidth="1.8" />
        </>
      )}
      {pose === 'book' && (
        <>
          <path d="M-7 -36l-6 12" stroke={skin} strokeWidth="3" />
          <path d="M7 -36l6 12" stroke={skin} strokeWidth="3" />
          <path d="M-8 -24h16v11h-16z" fill="#f6edd0" stroke={GOLD} strokeWidth="1.9" />
          <path d="M0 -24v11" stroke={GOLD} strokeWidth="1.4" />
        </>
      )}
      {pose === 'bin' && (
        <>
          <path d="M-7 -36l-9 12" stroke={skin} strokeWidth="3" />
          <path d="M7 -36l11 10" stroke={skin} strokeWidth="3" />
          <path d="M16 -22h16l-2 22H18z" stroke={LEAF_D} strokeWidth="2" fill="#e6f3d2" />
          <path d="M15 -25h18" stroke={LEAF_D} strokeWidth="2" />
          <path d="M21 -22l2-4M28 -22l1-4" stroke={LEAF_D} strokeWidth="1.6" />
        </>
      )}
      {pose === 'wave' && (
        <>
          <path d="M-7 -36l-10 10" stroke={skin} strokeWidth="3" />
          <path d="M7 -36l10 -14" stroke={skin} strokeWidth="3" />
        </>
      )}
      {pose === 'walk' && (
        <>
          <path d="M-7 -36l-11 11" stroke={skin} strokeWidth="3" />
          <path d="M7 -36l9 11" stroke={skin} strokeWidth="3" />
          <path d="M-12 -42h8v16h-8z" fill="#e8d6b8" stroke={INK} strokeWidth="1.6" />
        </>
      )}
      {pose === 'point' && (
        <>
          <path d="M-7 -36l-9 12" stroke={skin} strokeWidth="3" />
          <path d="M7 -36l16 -6" stroke={skin} strokeWidth="3" />
        </>
      )}
    </g>
  )
}

function Pine({ x, y, s = 1, tone = LEAF }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 0v-12" stroke="#6b4a2a" strokeWidth="2.4" />
      <path d="M0 -58l-16 26h32z" stroke={tone} strokeWidth="2" fill="#dff0c4" />
      <path d="M0 -42l-19 30h38z" stroke={tone} strokeWidth="2" fill="#e9f5d6" />
    </g>
  )
}

function RoundTree({ x, y, s = 1, tone = '#3f8a52' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 0v-26" stroke="#6b4a2a" strokeWidth="2.6" />
      <path d="M0 -26c-14 0-20-10-16-20 3-9 13-12 18-8 7-6 20-2 21 9 12 4 11 19-2 19z" stroke={tone} strokeWidth="2" fill="#e4f2c8" />
    </g>
  )
}

const SCENES = {
  home: {
    sky: '#f4fae3',
    people: [
      { x: 250, y: 250, pose: 'plant', i: 0 },
      { x: 330, y: 252, pose: 'wave', i: 3 },
      { x: 760, y: 250, pose: 'water', i: 1 },
      { x: 850, y: 252, pose: 'walk', i: 4 },
    ],
    kites: true,
  },
  learn: {
    sky: '#f3f7fb',
    people: [
      { x: 300, y: 250, pose: 'book', i: 2 },
      { x: 380, y: 252, pose: 'book', i: 5 },
      { x: 720, y: 250, pose: 'point', i: 0 },
      { x: 800, y: 252, pose: 'plant', i: 3 },
    ],
    kites: false,
  },
  discover: {
    sky: '#f6f9e9',
    people: [
      { x: 270, y: 252, pose: 'walk', i: 1 },
      { x: 350, y: 250, pose: 'water', i: 4 },
      { x: 700, y: 250, pose: 'bin', i: 2 },
      { x: 800, y: 252, pose: 'bin', i: 5 },
    ],
    kites: false,
  },
  quest: {
    sky: '#fdf3e4',
    people: [
      { x: 280, y: 250, pose: 'point', i: 3 },
      { x: 360, y: 252, pose: 'plant', i: 1 },
      { x: 720, y: 250, pose: 'walk', i: 0 },
      { x: 810, y: 252, pose: 'wave', i: 2 },
    ],
    kites: true,
  },
  explore: {
    sky: '#f2f7f6',
    people: [
      { x: 300, y: 250, pose: 'walk', i: 2 },
      { x: 380, y: 252, pose: 'point', i: 5 },
      { x: 740, y: 250, pose: 'wave', i: 4 },
      { x: 820, y: 252, pose: 'plant', i: 1 },
    ],
    kites: true,
  },
}

export function HeaderSketch({ variant = 'home', className = 'h-24 w-full md:h-32' }) {
  const s = SCENES[variant] || SCENES.home
  return (
    <svg
      viewBox="0 0 1000 300"
      role="img"
      aria-label="People planting, walking and sharing ideas outdoors"
      preserveAspectRatio="xMidYMax slice"
      className={className}
    >
      <rect width="1000" height="300" fill={s.sky} />
      {/* sun */}
      <circle cx="120" cy="62" r="26" fill="none" stroke={GOLD} strokeWidth="2.2" />
      <path
        d="M120 18v-10M120 116v-10M76 62H66M174 62h-10M89 31l-7-7M158 100l-7-7M89 93l-7 7M158 24l-7 7"
        stroke={GOLD}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* clouds */}
      <path
        d="M196 74q4-22 28-18 10-18 30-8 22-2 22 20h-80z"
        fill="#fdfef7"
        stroke={SKY}
        strokeWidth="1.8"
      />
      <path d="M600 52q4-18 24-15 9-15 26-6 18-2 18 17h-68z" fill="#fdfef7" stroke={SKY} strokeWidth="1.6" />
      {/* hills */}
      <path d="M0 246q140-64 300-22t290-18 250 6 160 26v62H0z" fill="#e6f4c9" stroke={LEAF} strokeWidth="2" />
      <path d="M0 268q180-34 340-6t300-8 360 20v26H0z" fill="#d4ebae" stroke={LEAF_D} strokeWidth="1.8" />
      {/* trees */}
      <Pine x={110} y={252} s={1.05} />
      <Pine x={160} y={256} s={0.78} tone={LEAF_D} />
      <RoundTree x={470} y={256} s={1} />
      <Pine x={900} y={254} s={0.92} />
      <RoundTree x={560} y={262} s={0.7} tone="#3f8a52" />
      {s.kites && (
        <>
          <path d="M640 150l18-14 4 22z" fill="#f4c04a" stroke="#b4610a" strokeWidth="1.8" />
          <path d="M652 158q8 26-6 42 6 8 16 10" stroke="#b4610a" strokeWidth="1.5" fill="none" />
        </>
      )}
      {/* grass marks */}
      <path
        d="M40 288q4-10 8 0M60 288q4-10 8 0M600 292q4-10 8 0M620 292q4-10 8 0M930 290q4-10 8 0"
        stroke={LEAF_D}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {s.people.map((p, n) => (
        <Person key={n} {...p} s={p.s || 1.35} />
      ))}
    </svg>
  )
}

export default HeaderSketch
