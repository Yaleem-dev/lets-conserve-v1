import { useEffect, useMemo, useState } from 'react'
import { Chapter } from './ui.jsx'
import { useT } from '../i18n.jsx'

/* Tic-tac-toe, nature edition. You are a leaf, the board answers with rain.
   Small enough to sit inside Quest, and a reason to come back tomorrow. */
const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

const winnerOf = (cells) => {
  for (const [a, b, c] of LINES) {
    if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) return cells[a]
  }
  return cells.every(Boolean) ? 'draw' : ''
}

/* Win if possible, block if needed, else centre, then a corner, then any. */
function aiMove(cells) {
  for (const mark of ['rain', 'leaf']) {
    for (const line of LINES) {
      const own = line.filter((i) => cells[i] === mark).length
      const empty = line.filter((i) => !cells[i])
      if (own === 2 && empty.length === 1) return empty[0]
    }
  }
  if (!cells[4]) return 4
  const corners = [0, 2, 6, 8].filter((i) => !cells[i])
  if (corners.length) return corners[Math.floor(Math.random() * corners.length)]
  const free = cells.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0)
  return free[Math.floor(Math.random() * free.length)]
}

function LeafMark({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19.5 4.5C9 4.5 4.5 9.5 4.5 16v3.5" stroke="#2f7d46" strokeWidth="2" />
      <path d="M19.5 4.5c0 9-5 13-12 13" stroke="#2f7d46" strokeWidth="2" />
      <path d="M11.5 10.5 8.5 7.5M14 8l-1-3" stroke="#5aa86a" strokeWidth="1.7" />
    </svg>
  )
}

function RainMark({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3.5c3 4 5 6.4 5 9a5 5 0 0 1-10 0c0-2.6 2-5 5-9Z" stroke="#1d5fa8" strokeWidth="2" />
      <path d="M9.6 13.2a2.5 2.5 0 0 0 2.4 2.4" stroke="#4f93cf" strokeWidth="1.7" />
    </svg>
  )
}

const EMPTY = ['', '', '', '', '', '', '', '', '']

export default function NatureGame() {
  const t = useT()
  const [cells, setCells] = useState(EMPTY)
  const result = useMemo(() => winnerOf(cells), [cells])
  const over = Boolean(result)
  const playerPlays = cells.filter((c) => c === 'leaf').length
  const rainPlays = cells.filter((c) => c === 'rain').length

  /* The board only answers after the person has moved. */
  useEffect(() => {
    if (over || playerPlays <= rainPlays) return
    const timer = window.setTimeout(() => {
      setCells((prev) => {
        if (winnerOf(prev) || prev.every(Boolean)) return prev
        const next = [...prev]
        next[aiMove(prev)] = 'rain'
        return next
      })
    }, 280)
    return () => window.clearTimeout(timer)
  }, [cells, over, playerPlays, rainPlays])

  const play = (i) => {
    if (over || cells[i] || playerPlays > rainPlays) return
    setCells((prev) => {
      const next = [...prev]
      next[i] = 'leaf'
      return next
    })
  }

  const reset = () => setCells(EMPTY)

  const message = result === 'leaf' ? t('game.win') : result === 'rain' ? t('game.lose') : result === 'draw' ? t('game.draw') : ''

  return (
    <section className="shell mt-2 pb-9" aria-labelledby="nature-game-title">
      <div className="rounded-[20px] border-[1.5px] border-line bg-mint-tint p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <Chapter>{t('game.kicker')}</Chapter>
            <h2 id="nature-game-title" className="mt-1 text-lg">
              {t('game.title')}
            </h2>
            <p className="mt-0.5 text-[0.8125rem] text-ink-soft">{t('game.lede')}</p>
          </div>
          <div className="flex items-center gap-3 text-[0.75rem] font-bold text-ink-soft">
            <span className="inline-flex items-center gap-1.5">
              <LeafMark className="h-4 w-4" />
              {t('game.you')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <RainMark className="h-4 w-4" />
              {t('game.them')}
            </span>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-5">
          <div className="grid grid-cols-3 gap-1.5">
            {cells.map((v, i) => (
              <button
                key={i}
                type="button"
                aria-label={`${t('game.title')} ${i + 1}`}
                onClick={() => play(i)}
                className="flex h-12 w-12 items-center justify-center rounded-[12px] border-[1.5px] border-line bg-paper sm:h-14 sm:w-14"
              >
                {v === 'leaf' && <LeafMark className="h-7 w-7" />}
                {v === 'rain' && <RainMark className="h-7 w-7" />}
              </button>
            ))}
          </div>
          <div className="min-w-[9rem] flex-1">
            <p aria-live="polite" className="min-h-[1.5rem] text-[0.9375rem] font-bold text-green-deep">
              {message}
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-leaf-edge bg-leaf px-3.5 py-1.5 text-[0.8125rem] font-bold text-green-deep"
            >
              {t('game.again')}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
