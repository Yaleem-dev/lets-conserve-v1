/* The banner for the AI page. It is a diagram, not decoration: a model on a
   chip, the rack it runs in, the water that cools it and the pylon it draws
   from, all standing on one line, then a small rising line for what it gives
   back. Two compositions, because a 4:1 strip cannot survive a 350px phone. */

const DOT_PATTERN = (id) => (
  <pattern id={id} width="26" height="26" patternUnits="userSpaceOnUse">
    <circle cx="2" cy="2" r="1.6" fill="#10402a" fillOpacity="0.13" />
  </pattern>
)

const BG = (id) => (
  <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stopColor="#f8f5e9" />
    <stop offset="55%" stopColor="#f1f4ea" />
    <stop offset="100%" stopColor="#ece7f6" />
  </linearGradient>
)

const LABEL = {
  fill: '#10402a',
  fontSize: 13,
  letterSpacing: 2.6,
  fontWeight: 700,
  opacity: 0.5,
  textAnchor: 'middle',
  fontFamily: 'inherit',
}

export function AIBannerWide({ className = '' }) {
  return (
    <svg
      viewBox="0 0 1200 300"
      className={className}
      role="img"
      aria-label="A model on a chip, the server rack it runs in, the water that cools it and the power pylon it draws from, with a rising line for what it gives back."
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {BG('aib-bg-w')}
        {DOT_PATTERN('aib-dots-w')}
      </defs>
      <rect width="1200" height="300" fill="url(#aib-bg-w)" />
      <rect width="1200" height="300" fill="url(#aib-dots-w)" />
      <path
        d="M30 246h1140"
        stroke="#10402a"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="5 13"
        opacity="0.26"
      />

      {/* the model, on a chip */}
      <g stroke="#10402a" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <rect x="92" y="154" width="92" height="92" rx="14" fill="#eae4fb" />
        <rect x="116" y="178" width="44" height="44" rx="9" fill="#7ac48a" />
        <path d="M108 172h-10M108 190h-10M108 208h-10M108 226h-10M168 172h10M168 190h10M168 208h10M168 226h10M110 144v10M128 144v10M146 144v10M164 144v10M110 256v-10M128 256v-10M146 256v-10M164 256v-10" strokeWidth="1.8" opacity="0.55" />
      </g>

      {/* the rack it runs in */}
      <g stroke="#10402a" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <rect x="300" y="100" width="104" height="146" rx="12" fill="#dbeafa" />
        <path d="M318 128h64M318 154h64M318 180h64M318 206h64" strokeWidth="3.4" opacity="0.38" />
        <circle cx="386" cy="130" r="3.6" fill="#f2a63c" stroke="none" />
        <circle cx="386" cy="156" r="3.6" fill="#7ac48a" stroke="none" />
        <circle cx="386" cy="182" r="3.6" fill="#f2a63c" stroke="none" />
      </g>

      {/* the pipe that carries the cooling water */}
      <path
        d="M404 150h58a34 34 0 0 1 34 34v6"
        fill="none"
        stroke="#4fa3d1"
        strokeWidth="9"
        strokeLinecap="round"
        opacity="0.42"
      />
      <path
        d="M404 150h58a34 34 0 0 1 34 34v6"
        fill="none"
        stroke="#10402a"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* where the water goes */}
      <g stroke="#10402a" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M470 214a14 14 0 0 1 14-14h104a14 14 0 0 1 14 14v18a14 14 0 0 1-14 14H484a14 14 0 0 1-14-14z" fill="#cfe6fa" />
        <path d="M488 226c8-6 16 6 24 0s16-6 24 0 16 6 24 0" fill="none" stroke="#4fa3d1" strokeWidth="2.6" opacity="0.85" />
        <path d="M488 238c8-6 16 6 24 0s16-6 24 0 16 6 24 0" fill="none" stroke="#4fa3d1" strokeWidth="2.6" opacity="0.55" />
      </g>

      {/* the grid behind it */}
      <g stroke="#10402a" strokeWidth="2.2" strokeLinecap="round" fill="none">
        <path d="M745 246V104" />
        <path d="M714 132h62M722 166h46" />
        <path d="M745 104l-31 142M745 104l31 142" opacity="0.8" />
        <path d="M726 132l19 114M764 132l-19 114" opacity="0.55" />
      </g>
      <path d="M745 110C640 64 470 68 352 104" fill="none" stroke="#10402a" strokeWidth="2" opacity="0.5" />
      <path d="M745 110c88-26 200-20 298 10" fill="none" stroke="#10402a" strokeWidth="2" opacity="0.32" />

      {/* and one thing it gives back */}
      <g stroke="#10402a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M880 246v-56" stroke="#7ac48a" strokeWidth="4" />
        <path d="M880 208c-23 0-35-14-35-29 21 0 35 12 35 29z" fill="#a6e5c0" />
        <path d="M882 200c21 0 30-12 30-25-18 0-30 11-30 25z" fill="#7ac48a" />
        <path d="M852 246h56" strokeWidth="2.4" opacity="0.45" />
      </g>
      <g stroke="#5f9c33" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.85">
        <path d="M962 240l32-24 28 13 42-36" />
        <circle cx="962" cy="240" r="3" fill="#5f9c33" />
        <circle cx="1024" cy="229" r="3" fill="#5f9c33" />
        <circle cx="1066" cy="193" r="3" fill="#5f9c33" />
      </g>

      <g {...LABEL}>
        <text x="248" y="278">COMPUTE</text>
        <text x="536" y="278">WATER</text>
        <text x="745" y="278">POWER</text>
        <text x="1020" y="278">GAIN</text>
      </g>
    </svg>
  )
}

export function AIBannerTall({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 358"
      className={className}
      role="img"
      aria-label="A model on a chip feeding a server rack, with a cooling tank of water and a power pylon beside it."
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {BG('aib-bg-t')}
        {DOT_PATTERN('aib-dots-t')}
      </defs>
      <rect width="400" height="358" fill="url(#aib-bg-t)" />
      <rect width="400" height="358" fill="url(#aib-dots-t)" />
      <path d="M14 316h372" stroke="#10402a" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="5 12" opacity="0.26" />

      {/* the model on a chip, feeding the rack */}
      <g stroke="#10402a" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        <rect x="116" y="44" width="88" height="88" rx="13" fill="#eae4fb" />
        <rect x="140" y="68" width="40" height="40" rx="8" fill="#7ac48a" />
        <path d="M130 58h-9M130 74h-9M130 90h-9M130 106h-9M190 58h9M190 74h9M190 90h9M190 106h9" strokeWidth="1.7" opacity="0.55" />
        <path d="M160 132v54M160 158h-20M160 176h20" strokeWidth="2" opacity="0.5" />
      </g>

      {/* the rack */}
      <g stroke="#10402a" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <rect x="112" y="186" width="136" height="130" rx="12" fill="#dbeafa" />
        <path d="M130 212h100M130 238h100M130 264h100M130 290h100" strokeWidth="3.2" opacity="0.38" />
        <circle cx="232" cy="214" r="3.4" fill="#f2a63c" stroke="none" />
        <circle cx="232" cy="240" r="3.4" fill="#7ac48a" stroke="none" />
      </g>

      {/* the cooling water */}
      <path d="M112 236H92a18 18 0 0 0-18 18v8" fill="none" stroke="#4fa3d1" strokeWidth="8" strokeLinecap="round" opacity="0.42" />
      <path d="M112 236H92a18 18 0 0 0-18 18v8" fill="none" stroke="#10402a" strokeWidth="1.7" strokeLinecap="round" opacity="0.45" />
      <g stroke="#10402a" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M20 276a12 12 0 0 1 12-12h64a12 12 0 0 1 12 12v28a12 12 0 0 1-12 12H32a12 12 0 0 1-12-12z" fill="#cfe6fa" />
        <path d="M34 292c7-5 14 5 21 0s14-5 21 0 14 5 21 0" fill="none" stroke="#4fa3d1" strokeWidth="2.4" opacity="0.85" />
      </g>

      {/* the grid */}
      <g stroke="#10402a" strokeWidth="2.2" strokeLinecap="round" fill="none">
        <path d="M330 316V196" />
        <path d="M304 214h52M310 240h40" />
        <path d="M330 196l-26 120M330 196l26 120" opacity="0.8" />
        <path d="M312 214l18 102M348 214l-18 102" opacity="0.55" />
      </g>
      <path d="M330 200C296 176 268 186 250 200" fill="none" stroke="#10402a" strokeWidth="2" opacity="0.45" />

      <g {...LABEL}>
        <text x="160" y="26">COMPUTE</text>
        <text x="64" y="350" fontSize="11">WATER</text>
        <text x="330" y="350" fontSize="11">POWER</text>
      </g>
    </svg>
  )
}

export function AIBanner({ className = '' }) {
  return (
    <>
      <AIBannerTall className={`${className} block sm:hidden`} />
      <AIBannerWide className={`${className} hidden sm:block`} />
    </>
  )
}
