import { useMemo, useState } from 'react'
import { Btn, Chapter } from './ui.jsx'
import { CARD_CATS, FLASHCARDS } from '../data/flashcards.js'

/* One colour per topic, so the deck reads as a set of colour-coded groups
   rather than a wall of identical cards. Every pair is dark ink on a pastel
   fill, well above the 4.5:1 needed for body text. */
const TONE = {
  climate: { bg: '#eef9dc', edge: '#5f9c33', ink: '#1c4a2b' },
  energy: { bg: '#fdf1c6', edge: '#b8862f', ink: '#5a4409' },
  nature: { bg: '#e4f4d9', edge: '#3f7d3a', ink: '#26491f' },
  water: { bg: '#dbeafa', edge: '#2f7da6', ink: '#14405f' },
  waste: { bg: '#fde7e2', edge: '#b8452f', ink: '#7a2b24' },
  people: { bg: '#eae4fb', edge: '#5b3fa8', ink: '#3b2870' },
}

function Card({ card, open, onToggle }) {
  const tone = TONE[card.c] || TONE.climate
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={open}
      aria-label={`${card.t}. ${open ? card.d : 'Tap to see the definition.'}`}
      className="relative block h-40 w-full rounded-[16px] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-deep"
      style={{ perspective: '1000px' }}
    >
      <span
        className="relative block h-full w-full"
        style={{
          transformStyle: 'preserve-3d',
          transform: open ? 'rotateY(180deg)' : 'none',
          transition: 'transform 420ms ease',
        }}
      >
        {/* front */}
        <span
          className="absolute inset-0 flex flex-col justify-between rounded-[16px] border-[1.5px] p-3"
          style={{ backfaceVisibility: 'hidden', background: tone.bg, borderColor: tone.edge }}
        >
          <span
            className="text-[0.5625rem] font-bold uppercase tracking-[0.1em]"
            style={{ color: tone.ink, opacity: 0.75 }}
          >
            {CARD_CATS.find((c) => c.id === card.c)?.label || 'Climate'}
          </span>
          <span className="text-[0.9375rem] font-bold leading-tight" style={{ color: tone.ink }}>
            {card.t}
          </span>
          <span className="text-[0.625rem] font-semibold" style={{ color: tone.ink, opacity: 0.6 }}>
            Tap to flip
          </span>
        </span>
        {/* back */}
        <span
          className="absolute inset-0 flex items-center rounded-[16px] border-[1.5px] p-3"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background: '#ffffff',
            borderColor: tone.edge,
          }}
        >
          <span className="text-[0.8125rem] leading-snug text-ink-soft">{card.d}</span>
        </span>
      </span>
    </button>
  )
}

export default function Flashcards() {
  const [cat, setCat] = useState('all')
  const [open, setOpen] = useState(() => new Set())
  const [order, setOrder] = useState(() => FLASHCARDS.map((_, i) => i))

  const list = useMemo(
    () => order.map((i) => FLASHCARDS[i]).filter((c) => cat === 'all' || c.c === cat),
    [cat, order],
  )

  const toggle = (term) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(term)) next.delete(term)
      else next.add(term)
      return next
    })

  const shuffle = () => {
    const next = order.slice()
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[next[i], next[j]] = [next[j], next[i]]
    }
    setOrder(next)
    setOpen(new Set())
  }

  const count = (id) => (id === 'all' ? FLASHCARDS.length : FLASHCARDS.filter((c) => c.c === id).length)

  return (
    <section id="learn-flashcards" tabIndex={-1} className="shell scroll-mt-28 pb-7">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3 border-b-[1.5px] border-line pb-3">
        <div>
          <Chapter>Flashcards</Chapter>
          <h2 className="mt-1 text-xl">Every word you need, in one line.</h2>
          <p className="mt-1 text-[0.8125rem] text-slate">
            {FLASHCARDS.length} terms. Tap a card to turn it over.
          </p>
        </div>
        <Btn variant="ghost" onClick={shuffle} className="!px-3.5 !py-2 !text-[0.8125rem]">
          Shuffle
        </Btn>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {[{ id: 'all', label: 'All' }, ...CARD_CATS].map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCat(c.id)}
            aria-pressed={cat === c.id}
            className={`rounded-full border-[1.5px] px-3 py-1.5 text-[0.75rem] font-bold transition-colors ${
              cat === c.id
                ? 'border-leaf-edge bg-leaf text-green-deep'
                : 'border-line bg-panel text-ink-soft hover:border-leaf-edge hover:bg-leaf-3'
            }`}
          >
            {c.label} <span className="tabular-nums opacity-60">{count(c.id)}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {list.map((c) => (
          <Card key={c.t} card={c} open={open.has(c.t)} onToggle={() => toggle(c.t)} />
        ))}
      </div>
    </section>
  )
}
