import { useMemo, useState } from 'react'
import { Btn, Chapter } from '../components/ui.jsx'
import { Flashcard } from '../components/Flashcards.jsx'
import { CARD_CATS, FLASHCARDS } from '../data/flashcards.js'

/* The full deck. Nothing here but cards, so the Learn page can stay short and
   this page can be as long as the glossary needs to be. */
export default function FlashcardsPage({ go }) {
  const [cat, setCat] = useState('all')
  const [open, setOpen] = useState(() => new Set())
  const [order, setOrder] = useState(() => FLASHCARDS.map((_, i) => i))

  const list = useMemo(
    () => order.filter((i) => cat === 'all' || FLASHCARDS[i].c === cat),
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
    <div className="route-view">
      <section className="shell pt-4 pb-7">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b-[1.5px] border-line pb-3">
          <div>
            <Chapter>Flashcards</Chapter>
            <h1 className="mt-1 text-2xl">The whole glossary.</h1>
            <p className="mt-1 text-[0.8125rem] text-slate">
              {FLASHCARDS.length} terms, plain language. Tap a card to turn it over.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Btn variant="ghost" onClick={shuffle} className="!px-3.5 !py-2 !text-[0.8125rem]">
              Shuffle
            </Btn>
            <Btn variant="soft" onClick={() => go && go('learn')} className="!px-3.5 !py-2 !text-[0.8125rem]">
              Back to Learn
            </Btn>
          </div>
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
          {list.map((i) => (
            <Flashcard
              key={FLASHCARDS[i].t}
              card={FLASHCARDS[i]}
              index={i}
              open={open.has(FLASHCARDS[i].t)}
              onToggle={() => toggle(FLASHCARDS[i].t)}
            />
          ))}
        </div>

        <p className="mt-5 text-[0.75rem] text-slate">
          Showing {list.length} of {FLASHCARDS.length} terms.
        </p>
      </section>
    </div>
  )
}
