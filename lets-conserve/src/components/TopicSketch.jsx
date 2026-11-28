/* Small hand-drawn outline doodles, one per topic.
   Thin multicolour strokes, no fills except light accents, no filters. */

const INK = '#20402f'
const C = ['#1f7a4d', '#1d6fa8', '#d9711f', '#b23a48', '#6a4c93', '#0f8a8a', '#c9a227']

function svg(name) {
  const [a, b, c] = [C[0], C[1], C[2]]
  switch (name) {
    case 'ocean':
      return (
        <>
          <circle cx="88" cy="20" r="9" stroke={C[6]} strokeWidth="2" />
          <path d="M8 40q9-8 18 0t18 0 18 0 18 0 18 0" stroke={b} strokeWidth="2" />
          <path d="M8 54q9-8 18 0t18 0 18 0 18 0 18 0" stroke={a} strokeWidth="2" />
          <path d="M30 68q8-7 20 0-12 7-20 0z" stroke={C[3]} strokeWidth="2" />
          <path d="M50 68l8-5v10z" stroke={C[3]} strokeWidth="2" />
          <circle cx="37" cy="66" r="1.2" fill={C[3]} />
        </>
      )
    case 'climate':
      return (
        <>
          <circle cx="34" cy="28" r="12" stroke={C[6]} strokeWidth="2" />
          <path d="M34 8v5M34 43v5M14 28h5M49 28h5M20 14l4 4M44 38l4 4M20 42l4-4M44 18l4-4" stroke={C[6]} strokeWidth="1.6" />
          <path d="M80 12v34a8 8 0 1 0 12 0V12a6 6 0 0 0-12 0z" stroke={b} strokeWidth="2" />
          <path d="M86 22v24" stroke={C[3]} strokeWidth="3" />
          <path d="M60 72h48" stroke={a} strokeWidth="1.8" />
        </>
      )
    case 'heat':
      return (
        <>
          <circle cx="60" cy="56" r="15" stroke={C[6]} strokeWidth="2" />
          <path d="M60 34v-7M60 85v-7M38 56h-7M89 56h-7" stroke={C[6]} strokeWidth="1.6" />
          <path d="M16 20q8-8 16 0t16 0 16 0 16 0 16 0" stroke={C[3]} strokeWidth="2" />
          <path d="M16 33q8-8 16 0t16 0 16 0 16 0 16 0" stroke={C[2]} strokeWidth="2" />
        </>
      )
    case 'water':
      return (
        <>
          <path d="M14 26h24a10 10 0 0 1 10 10v6" stroke={b} strokeWidth="2" />
          <path d="M22 26v-8h10" stroke={b} strokeWidth="2" />
          <path d="M48 42v4" stroke={b} strokeWidth="2.4" />
          <path d="M48 52c0 6-7 12-7 12s-7-6-7-12a7 7 0 0 1 14 0z" stroke={C[1]} strokeWidth="2" />
          <path d="M74 20c0 5-6 10-6 10s-6-5-6-10a6 6 0 0 1 12 0z" stroke={a} strokeWidth="1.8" />
          <path d="M92 44c0 4-5 8-5 8s-5-4-5-8a5 5 0 0 1 10 0z" stroke={a} strokeWidth="1.6" />
          <path d="M16 72h88" stroke={C[5]} strokeWidth="1.8" />
        </>
      )
    case 'waste':
      return (
        <>
          <path d="M16 32h24v40H16z" stroke={a} strokeWidth="2" />
          <path d="M13 26h30" stroke={a} strokeWidth="2" />
          <path d="M24 26v-6M34 26v-6" stroke={a} strokeWidth="1.6" />
          <path d="M56 32h24v40H56z" stroke={b} strokeWidth="2" />
          <path d="M53 26h30" stroke={b} strokeWidth="2" />
          <path d="M62 26v-6" stroke={b} strokeWidth="1.6" />
          <path d="M20 42l2-4M28 50l2-4M64 44l2-4M72 54l2-4" stroke={INK} strokeWidth="1.4" />
        </>
      )
    case 'circular':
    case 'pollution':
      return (
        <>
          <path d="M30 22h22l6 12v22H26V34z" stroke={b} strokeWidth="2" />
          <path d="M44 22v-8h-8" stroke={b} strokeWidth="2" />
          <path d="M70 30a18 18 0 1 1-8 34" stroke={a} strokeWidth="2" />
          <path d="M70 30l-7 3 5 7z" stroke={a} strokeWidth="1.8" />
          <path d="M40 14q-6-8 2-12M50 12q-4-8 4-11" stroke={C[4]} strokeWidth="1.8" />
          <path d="M14 76h90" stroke={C[5]} strokeWidth="1.8" />
        </>
      )
    case 'forest':
    case 'forests':
      return (
        <>
          <path d="M30 76V48" stroke="#6b4a2a" strokeWidth="2.4" />
          <path d="M30 20l-18 28h36z" stroke={a} strokeWidth="2" />
          <path d="M30 38l-22 32h44z" stroke={a} strokeWidth="2" />
          <path d="M78 76V56" stroke="#6b4a2a" strokeWidth="2.2" />
          <path d="M78 56c-12 0-16-8-13-17 2-8 11-10 15-7 6-5 17-2 18 8 10 3 9 16-2 16z" stroke={C[0]} strokeWidth="2" />
          <path d="M8 80h96" stroke={C[5]} strokeWidth="1.8" />
          <path d="M52 14q6-6 12 0" stroke={C[4]} strokeWidth="1.6" />
        </>
      )
    case 'geography':
      return (
        <>
          <circle cx="50" cy="44" r="28" stroke={b} strokeWidth="2" />
          <path d="M22 44h56M50 16c8 8 12 18 12 28S58 64 50 72c-8-8-12-18-12-28s4-20 12-28z" stroke={b} strokeWidth="1.6" />
          <path d="M84 22l8-8" stroke={C[2]} strokeWidth="2.2" />
          <path d="M92 14a7 7 0 0 1 0 10 7 7 0 0 1 0-10z" stroke={C[2]} strokeWidth="1.8" />
          <path d="M18 78h84" stroke={a} strokeWidth="1.6" />
        </>
      )
    case 'nature':
      return (
        <>
          <circle cx="40" cy="46" r="8" stroke={C[4]} strokeWidth="2" />
          <path d="M40 38c0-8 6-8 6-14-8 0-10 6-6 14zM48 46c8 0 8-6 14-6 0 8-6 10-14 6zM40 54c0 8-6 8-6 14 8 0 10-6 6-14zM32 46c-8 0-8 6-14 6 0-8 6-10 14-6z" stroke={C[2]} strokeWidth="1.8" />
          <path d="M76 30q14-10 22 2t-12 20-10-22z" stroke={a} strokeWidth="2" />
          <path d="M84 38l8 6" stroke={a} strokeWidth="1.6" />
          <path d="M16 78q4-10 8 0M34 78q4-10 8 0M60 78q4-10 8 0M86 78q4-10 8 0" stroke={C[0]} strokeWidth="1.8" />
        </>
      )
    case 'energy':
      return (
        <>
          <path d="M44 20a18 18 0 0 1 10 33v7H34v-7a18 18 0 0 1 10-33z" stroke={C[6]} strokeWidth="2" />
          <path d="M36 52h16M38 60h12" stroke={C[6]} strokeWidth="1.8" />
          <path d="M44 10v-6M22 26l-5-4M66 26l5-4" stroke={C[6]} strokeWidth="1.6" />
          <path d="M78 34h16v20H78z" stroke={b} strokeWidth="2" />
          <path d="M84 40v6M90 40v6" stroke={b} strokeWidth="2" />
          <path d="M78 44c-8 0-8 12-8 18" stroke={b} strokeWidth="1.8" />
        </>
      )
    case 'transport':
      return (
        <>
          <circle cx="30" cy="60" r="13" stroke={C[3]} strokeWidth="2" />
          <circle cx="78" cy="60" r="13" stroke={C[3]} strokeWidth="2" />
          <path d="M30 60l16-22h20l12 22M46 38l12 22H30M78 60l-8-14" stroke={INK} strokeWidth="2" />
          <path d="M52 32h12" stroke={INK} strokeWidth="2" />
          <path d="M96 24c-8 0-10-6-10-6 8-1 10 6 10 6zM96 24c0-8 6-10 6-10 0 8-6 10-6 10z" stroke={a} strokeWidth="1.8" />
          <path d="M10 78h96" stroke={C[5]} strokeWidth="1.6" />
        </>
      )
    case 'air':
      return (
        <>
          <path d="M26 40q2-16 18-14 7-12 21-4 16-2 16 14H26z" fill="#eaf6ff" stroke={b} strokeWidth="2" />
          <path d="M18 58q14-8 28 0t28 0" stroke={C[5]} strokeWidth="2" />
          <path d="M18 70q18-10 36 0t36 0" stroke={C[5]} strokeWidth="1.8" />
          <path d="M78 22q4-8 12-4 8 2 6 8" stroke={a} strokeWidth="1.8" />
        </>
      )
    case 'coral':
      return (
        <>
          <path d="M40 76V46m0 8l-12-12m12 6l10-14M22 42l-4-10m22 22l-14-4m22-2l6-12" stroke={C[3]} strokeWidth="2" />
          <path d="M78 30q10-6 16 2t-8 12-8-14z" stroke={C[6]} strokeWidth="2" />
          <path d="M72 56a5 5 0 1 1 0-1z" stroke={b} strokeWidth="1.6" />
          <path d="M88 48a4 4 0 1 1 0-1z" stroke={b} strokeWidth="1.4" />
          <path d="M10 78h100" stroke={C[5]} strokeWidth="1.6" />
        </>
      )
    case 'community':
      return (
        <>
          <circle cx="34" cy="34" r="8" stroke={C[0]} strokeWidth="2" />
          <path d="M22 62c0-8 6-14 12-14s12 6 12 14" stroke={C[0]} strokeWidth="2" />
          <circle cx="64" cy="30" r="8" stroke={b} strokeWidth="2" />
          <path d="M52 58c0-8 6-14 12-14s12 6 12 14" stroke={b} strokeWidth="2" />
          <path d="M84 40c-6 0-8 6-6 10l6 10 6-10c2-4 0-10-6-10z" stroke={C[3]} strokeWidth="1.8" />
          <path d="M14 76h92" stroke={a} strokeWidth="1.6" />
        </>
      )
    default:
      return (
        <>
          <path d="M50 74V40" stroke={a} strokeWidth="2.4" />
          <path d="M50 40c-12 0-16-8-14-16 12-2 16 8 14 16zM50 40c12 0 16-8 14-16-12-2-16 8-14 16z" stroke={a} strokeWidth="2" />
          <path d="M30 74h40" stroke="#6b4a2a" strokeWidth="2" />
        </>
      )
  }
}

export function TopicSketch({ name = 'nature', className = 'h-20 w-full' }) {
  return (
    <svg viewBox="0 0 120 84" aria-hidden="true" preserveAspectRatio="xMidYMid meet" className={className} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {svg(String(name))}
    </svg>
  )
}

export default TopicSketch
