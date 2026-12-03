import { useEffect, useMemo, useState } from 'react'
import { Btn, Chapter } from './ui.jsx'
import { Icon } from './StickmanArt.jsx'
import { useT } from '../i18n.jsx'
import { DONATE_URL, MATTIE_URL } from '../data/content.js'

/* An open, local-only journal. Nothing leaves the browser: entries live in
   localStorage so the section works offline and without an account.
   The page is deliberately empty; prompts only appear when asked for. */
const KEY = 'lc:diary:v1'
const THEME_KEY = 'lc:diary:theme:v1'

export const COLORS = [
  { id: 'moss', bg: '#e4f2cf', edge: '#8fbf5f', ink: '#22401f', free: true },
  { id: 'sky', bg: '#dceafa', edge: '#7ba7d6', ink: '#1b3a58', free: true },
  { id: 'rose', bg: '#fbe2e2', edge: '#d98b8b', ink: '#5a1f1f', free: true },
  { id: 'gold', bg: '#fbecc4', edge: '#d7ae52', ink: '#4a3406' },
  { id: 'lilac', bg: '#ece4fb', edge: '#a48bd6', ink: '#392458' },
  { id: 'clay', bg: '#fbe4d2', edge: '#d59a69', ink: '#5a2f14' },
  { id: 'teal', bg: '#d8f1ea', edge: '#63b39c', ink: '#123a31' },
  { id: 'ink', bg: '#20302a', edge: '#3f5a4d', ink: '#eef4e6' },
  { id: 'sand', bg: '#f4ead4', edge: '#c9b184', ink: '#463a1f' },
]

const FREE = COLORS.filter((c) => c.free).map((c) => c.id)
const PROMPTS = ['lede', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6']

/* Mattie's name reads in several colours, like the mosaic he wrote about. */
const NAME_COLORS = ['#a63a2a', '#1d5fa8', '#17603c', '#7a5c0c', '#5b3fa8', '#1f6f7a']

function readEntries() {
  try {
    const raw = localStorage.getItem(KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function readTheme() {
  try {
    const raw = localStorage.getItem(THEME_KEY)
    const parsed = raw ? JSON.parse(raw) : null
    return {
      title: typeof parsed?.title === 'string' ? parsed.title : '',
      color: COLORS.some((c) => c.id === parsed?.color) ? parsed.color : 'moss',
    }
  } catch {
    return { title: '', color: 'moss' }
  }
}

export default function Diary() {
  const t = useT()
  const [entries, setEntries] = useState(readEntries)
  const [theme, setTheme] = useState(readTheme)
  const [draft, setDraft] = useState('')
  const [showPrompts, setShowPrompts] = useState(false)
  const [unlocked, setUnlocked] = useState(FREE)

  const palette = useMemo(() => COLORS, [])
  const tone = palette.find((c) => c.id === theme.color) || palette[0]

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(entries))
    } catch {
      /* storage unavailable · this session only */
    }
  }, [entries])

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, JSON.stringify(theme))
    } catch {
      /* storage unavailable */
    }
  }, [theme])

  const add = (event) => {
    event.preventDefault()
    if (!draft.trim()) return
    setEntries([{ id: `${Date.now()}`, at: new Date().toISOString(), text: draft.trim(), color: theme.color }, ...entries])
    setDraft('')
  }

  const remove = (id) => setEntries(entries.filter((e) => e.id !== id))

  return (
    <section id="diary" className="shell mt-6 scroll-mt-24 pb-9" aria-labelledby="diary-title">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-2 border-b-[1.5px] border-line pb-3">
        <div>
          <Chapter>{t('diary.kicker')}</Chapter>
          <h2 id="diary-title" className="mt-1 text-xl">
            {theme.title || t('diary.headline')}
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={t('diary.colors')}>
          {palette.map((c) => {
            const open = unlocked.includes(c.id)
            return (
              <button
                key={c.id}
                type="button"
                aria-label={c.id}
                aria-pressed={theme.color === c.id}
                disabled={!open}
                onClick={() => setTheme({ ...theme, color: c.id })}
                className={`h-7 w-7 rounded-full border-[1.5px] transition-transform ${theme.color === c.id ? 'scale-110' : ''} ${open ? '' : 'opacity-30'}`}
                style={{ background: c.bg, borderColor: c.edge }}
              />
            )
          })}
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col gap-3">
          <form onSubmit={add} className="rounded-[18px] border-[1.5px] border-line p-4" style={{ background: tone.bg }}>
            <label className="sr-only" htmlFor="diary-entry">
              {t('diary.headline')}
            </label>
            <textarea
              id="diary-entry"
              rows={5}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="How are you doing today?"
              className="w-full resize-y rounded-xl border-[1.5px] border-line bg-paper/85 px-3 py-2.5 text-[0.9375rem] leading-relaxed text-ink outline-none focus:border-leaf-edge"
            />

            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <Btn type="submit" className="!px-4 !py-2 !text-[0.8125rem]">
                {t('diary.save')}
              </Btn>
              <button
                type="button"
                aria-expanded={showPrompts}
                onClick={() => setShowPrompts(!showPrompts)}
                className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-paper px-3 py-1.5 text-[0.75rem] font-bold text-green-deep"
              >
                <Icon name={showPrompts ? 'close' : 'learn'} className="h-3.5 w-3.5" strokeWidth={2.4} />
                {t('diary.promptToggle')}
              </button>
              <a
                href={DONATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-warm-edge bg-warm px-3 py-1.5 text-[0.75rem] font-bold text-warm-ink"
              >
                {t('diary.unlock')}
                <Icon name="arrow" className="h-3 w-3" strokeWidth={2.4} />
              </a>
            </div>

            {showPrompts && (
              <div className="mt-2.5 rounded-xl border-[1.5px] border-dashed border-line bg-paper/70 p-2.5">
                <p className="text-[0.6875rem] font-bold uppercase tracking-wide text-slate">{t('diary.promptsHint')}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {PROMPTS.map((p) => {
                    const label = p === 'lede' ? t('diary.lede') : t(`diary.${p}`)
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setDraft((prev) => (prev ? `${prev} ${label}` : label))}
                        className="rounded-full border-[1.5px] border-line bg-panel px-2.5 py-1 text-left text-[0.75rem] font-semibold text-ink-soft hover:border-leaf-edge hover:bg-leaf-3"
                      >
                        {label}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            <p className="mt-2 text-[0.6875rem] leading-snug text-slate">{t('diary.colorsHint')}</p>
          </form>

          <blockquote className="rounded-[18px] border-[1.5px] border-line bg-gold-tint p-4">
            <p className="text-[1.0625rem] font-bold leading-snug text-gold-deep">“{t('diary.quote')}”</p>
            <footer className="mt-1.5 flex flex-col items-start gap-1">
              <span className="text-[0.8125rem] font-bold">
                {t('diary.quoteBy').split('').map((ch, i) => (
                  <span key={`${ch}-${i}`} style={{ color: NAME_COLORS[i % NAME_COLORS.length] }}>
                    {ch}
                  </span>
                ))}
              </span>
              <a
                href={MATTIE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[0.75rem] font-bold text-green-deep underline decoration-2 underline-offset-4"
              >
                {t('diary.legacy')}
              </a>
            </footer>
          </blockquote>
        </div>

        <div className="flex flex-col gap-2">
          {entries.length === 0 && (
            <p className="rounded-[18px] border-[1.5px] border-dashed border-line bg-panel p-4 text-[0.875rem] text-slate">
              {t('diary.empty')}
            </p>
          )}
          {entries.slice(0, 8).map((e) => {
            const c = palette.find((p) => p.id === e.color) || palette[0]
            return (
              <article key={e.id} className="rounded-[16px] border-[1.5px] border-line p-3.5" style={{ background: c.bg }}>
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[0.6875rem] font-bold uppercase tracking-wide" style={{ color: c.ink }}>
                    {new Date(e.at).toLocaleDateString()}
                  </p>
                  <button
                    type="button"
                    onClick={() => remove(e.id)}
                    aria-label={t('diary.delete')}
                    className="text-[0.75rem] font-bold underline underline-offset-4"
                    style={{ color: c.ink }}
                  >
                    ×
                  </button>
                </div>
                <p className="mt-1 whitespace-pre-line text-[0.875rem] leading-snug" style={{ color: c.ink }}>
                  {e.text}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
