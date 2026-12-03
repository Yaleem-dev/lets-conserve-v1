import { useMemo, useState } from 'react'
import { Btn, Chapter } from './ui.jsx'
import CardGlyph, { glyphFor } from './CardGlyph.jsx'
import { CARD_CATS, FLASHCARDS } from '../data/flashcards.js'

/* A wide, deliberately varied palette. Colour is picked from each card's
   position in the master list (not from its topic), so the deck reads as a
   spread of colours instead of six repeated tints, and a term keeps the same
   colour through shuffle and filtering. Every pair is dark ink on a pastel
   fill, all comfortably above the 4.5:1 WCAG AA floor for body text. */
export const PALETTE = [
  { bg: '#eef9dc', edge: '#5f9c33', ink: '#1c4a2b' }, // green
  { bg: '#fdf1c6', edge: '#b8862f', ink: '#5a4409' }, // amber
  { bg: '#dbeafa', edge: '#2f7da6', ink: '#14405f' }, // blue
  { bg: '#fde7e2', edge: '#b8452f', ink: '#7a2b24' }, // coral
  { bg: '#eae4fb', edge: '#5b3fa8', ink: '#3b2870' }, // violet
  { bg: '#ffe9f3', edge: '#b83f78', ink: '#72203f' }, // pink
  { bg: '#ddf5f0', edge: '#2c8b7d', ink: '#14453c' }, // teal
  { bg: '#fff0db', edge: '#b56a1f', ink: '#4e2b06' }, // orange
  { bg: '#e8f0ff', edge: '#3a63b8', ink: '#1b356b' }, // indigo
  { bg: '#f7e9ff', edge: '#8a3fb0', ink: '#4d1c69' }, // purple
  { bg: '#f1f8d4', edge: '#6b8f2a', ink: '#33460f' }, // lime
  { bg: '#f6ecdf', edge: '#8a6134', ink: '#4a3016' }, // tan
  { bg: '#e6f7ec', edge: '#2f8a52', ink: '#154b2b' }, // leaf
  { bg: '#edf2f7', edge: '#4a5b6b', ink: '#22303c' }, // slate
  { bg: '#fde8f7', edge: '#a63b96', ink: '#5e1a54' }, // magenta
  { bg: '#e4f6fb', edge: '#2b7f9c', ink: '#0f3f4e' }, // cyan
]

export function toneFor(index) {
  return PALETTE[index % PALETTE.length]
}

export function catLabel(id) {
  return CARD_CATS.find((c) => c.id === id)?.label || 'Climate'
}

/* The card itself is shared by the Learn preview and the full deck page, so a
   term looks and flips the same wherever it appears. */
export function Flashcard({ card, index, open, onToggle }) {
  const tone = toneFor(index)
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
        {/* front: a drawn glyph for the word itself, its topic, then the term */}
        <span
          className="absolute inset-0 flex flex-col rounded-[16px] border-[1.5px] p-3"
          style={{ backfaceVisibility: 'hidden', background: tone.bg, borderColor: tone.edge }}
        >
          <span className="flex items-start justify-between gap-2">
            <span
              className="text-[0.5625rem] font-bold uppercase tracking-[0.1em]"
              style={{ color: tone.ink, opacity: 0.75 }}
            >
              {catLabel(card.c)}
            </span>
            <CardGlyph name={glyphFor(card)} color={tone.edge} className="h-5 w-5 shrink-0" strokeWidth={1.6} />
          </span>
          <span
            className="mt-auto text-[1.0625rem] leading-none"
            style={{ color: tone.ink, opacity: 0.45 }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 48 24" className="h-4 w-10" fill="none" stroke={tone.edge} strokeWidth="2" strokeLinecap="round">
              <path d="M2 12c6-6 12-6 18 0s12 6 18 0" />
            </svg>
          </span>
          <span className="mt-1 text-[0.9375rem] font-bold leading-tight" style={{ color: tone.ink }}>
            {card.t}
          </span>
          <span className="mt-1.5 text-[0.625rem] font-semibold" style={{ color: tone.ink, opacity: 0.6 }}>
            Tap to flip
          </span>
        </span>
        {/* back: the same glyph, so the word keeps its picture when flipped */}
        <span
          className="absolute inset-0 flex flex-col rounded-[16px] border-[1.5px] p-3"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background: tone.bg,
            borderColor: tone.edge,
          }}
        >
          <span className="flex items-center gap-1.5">
            <CardGlyph name={glyphFor(card)} color={tone.edge} className="h-4 w-4 shrink-0" strokeWidth={1.7} />
            <span className="truncate text-[0.625rem] font-bold uppercase tracking-[0.08em]" style={{ color: tone.ink, opacity: 0.7 }}>
              {card.t}
            </span>
          </span>
          <span className="mt-1.5 flex-1 overflow-hidden text-[0.75rem] leading-snug" style={{ color: tone.ink }}>
            {card.d}
          </span>
        </span>
      </span>
    </button>
  )
}

/* Six cards, one from each topic and each in a different colour from the
   palette, so the preview shows a spread of six distinct tints rather than the
   same green twice. A term keeps the same colour here and in the full deck. */
function previewIndexes() {
  const cats = new Set()
  const tones = new Set()
  const picks = []
  FLASHCARDS.forEach((c, i) => {
    if (picks.length >= 6) return
    const tone = i % PALETTE.length
    if (cats.has(c.c) || tones.has(tone)) return
    cats.add(c.c)
    tones.add(tone)
    picks.push(i)
  })
  return picks
}

export default function Flashcards({ go }) {
  const [open, setOpen] = useState(() => new Set())
  const picks = useMemo(previewIndexes, [])

  const toggle = (term) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(term)) next.delete(term)
      else next.add(term)
      return next
    })

  return (
    <section id="learn-flashcards" tabIndex={-1} className="shell scroll-mt-28 pb-7">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3 border-b-[1.5px] border-line pb-3">
        <div>
          <Chapter>Flashcards</Chapter>
          <h2 className="mt-1 text-xl">Every word you need, in one line.</h2>
          <p className="mt-1 text-[0.8125rem] text-slate">
            Six to start. {FLASHCARDS.length} terms in the full deck.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {picks.map((i) => (
          <Flashcard
            key={FLASHCARDS[i].t}
            card={FLASHCARDS[i]}
            index={i}
            open={open.has(FLASHCARDS[i].t)}
            onToggle={() => toggle(FLASHCARDS[i].t)}
          />
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Btn onClick={() => go && go('flashcards')} className="!px-4 !py-2 !text-[0.8125rem]">
          View all {FLASHCARDS.length} cards
        </Btn>
        <span className="text-[0.75rem] text-slate">Flip, filter by topic, or shuffle.</span>
      </div>
    </section>
  )
}
