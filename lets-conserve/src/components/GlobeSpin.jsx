/* A small Earth that turns on the edge of a card. The continents are drawn
   once on a wide strip and the strip slides behind a circular mask, so the
   sphere reads as rotating without any 3D or animation library. */
export default function GlobeSpin({ className = 'h-24 w-24' }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none block overflow-hidden rounded-full ${className}`}>
      <style>{`
        @keyframes lcGlobeSpin { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .lc-globe-track { animation: lcGlobeSpin 18s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .lc-globe-track { animation: none; } }
      `}</style>
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <defs>
          <radialGradient id="lcSpinSea" cx="34%" cy="28%" r="80%">
            <stop offset="0%" stopColor="#a8d7f4" />
            <stop offset="100%" stopColor="#4a90c8" />
          </radialGradient>
          <clipPath id="lcSpinClip"><circle cx="50" cy="50" r="48" /></clipPath>
        </defs>
        <circle cx="50" cy="50" r="48" fill="url(#lcSpinSea)" />
        <g clipPath="url(#lcSpinClip)">
          {/* the strip is twice the width and repeats its own pattern */}
          <g className="lc-globe-track">
            <g fill="#2f8a52" opacity="0.92">
              <path d="M8 30c6-6 15-6 19-2 3 3 1 8-3 10-4 2-3 6-8 7-5 1-11-2-12-6-1-4 1-7 4-9z" />
              <path d="M12 62c5-4 12-2 14 3 2 6-2 12-6 15-3 2-6 0-7-5-1-6-3-11-1-13z" />
              <path d="M36 44c7-2 14 1 15 6 1 6-3 11-7 13-4 1-7-3-8-8-1-5-2-10 0-11z" />
              <path d="M58 26c6-3 13-1 16 3 2 3 0 6-3 7-4 1-9 0-12-3-2-3-3-6-1-7z" />
              <path d="M64 52c6-1 11 3 11 8 1 6-3 11-7 12-3 1-6-2-7-7-1-6-1-12 3-13z" />
              <path d="M86 36c4-3 9-1 10 3 1 4-2 8-5 9-3 1-5-2-6-5-1-3-1-6 1-7z" />
              <path d="M92 66c3-2 7 0 7 3 0 3-2 6-5 6-2 0-3-2-3-5 0-2 0-3 1-4z" />
            </g>
            <g fill="#2f8a52" opacity="0.92" transform="translate(100 0)">
              <path d="M8 30c6-6 15-6 19-2 3 3 1 8-3 10-4 2-3 6-8 7-5 1-11-2-12-6-1-4 1-7 4-9z" />
              <path d="M12 62c5-4 12-2 14 3 2 6-2 12-6 15-3 2-6 0-7-5-1-6-3-11-1-13z" />
              <path d="M36 44c7-2 14 1 15 6 1 6-3 11-7 13-4 1-7-3-8-8-1-5-2-10 0-11z" />
              <path d="M58 26c6-3 13-1 16 3 2 3 0 6-3 7-4 1-9 0-12-3-2-3-3-6-1-7z" />
              <path d="M64 52c6-1 11 3 11 8 1 6-3 11-7 12-3 1-6-2-7-7-1-6-1-12 3-13z" />
              <path d="M86 36c4-3 9-1 10 3 1 4-2 8-5 9-3 1-5-2-6-5-1-3-1-6 1-7z" />
              <path d="M92 66c3-2 7 0 7 3 0 3-2 6-5 6-2 0-3-2-3-5 0-2 0-3 1-4z" />
            </g>
          </g>
          {/* soft light and shade, so the disc looks round while the strip moves under it */}
          <ellipse cx="34" cy="30" rx="30" ry="24" fill="#ffffff" opacity="0.22" />
          <ellipse cx="72" cy="76" rx="34" ry="28" fill="#0b2c4a" opacity="0.16" />
        </g>
        <circle cx="50" cy="50" r="48" fill="none" stroke="#1d5fa8" strokeWidth="2" opacity="0.55" />
      </svg>
    </span>
  )
}
