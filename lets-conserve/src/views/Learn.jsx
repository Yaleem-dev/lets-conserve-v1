import { useMemo, useRef, useState } from 'react'
import { Art, Doodle, Icon, TopArt } from '../components/StickmanArt.jsx'
import { Btn, Chapter, Chip, Pill, Meter, LangNotice } from '../components/ui.jsx'
import Flashcards from '../components/Flashcards.jsx'
import { learnTopics, learnCategories, facts, quizQuestions, videos } from '../data/content.js'
import { useT, useC } from '../i18n.jsx'
import { factsPool } from '../data/factpool.js'
import { AbstractArt } from '../components/AbstractArt.jsx'
import { knowledgeRounds } from '../data/knowledgeLibrary.js'
import { QUIZ_BONUS } from '../hooks/useProgress.js'


function shuffled(items) {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}
const originalFacts = facts.map((fact, i) => ({ ...fact, translationKey: `f.${i}` }))
const extraFacts = factsPool.map((fact, i) => ({ ...fact, translationKey: `factpool.${i}` }))
const learnFactBank = [...originalFacts, ...extraFacts]

const TINTS = ['bg-blush', 'bg-mint-tint', 'bg-sky-tint', 'bg-lilac', 'bg-tan', 'bg-butter', 'bg-panel']

/* One colour per topic, so a reader learns the code at a glance. Ocean is blue
   everywhere it appears. Every pairing clears AA for bold small text. */
const CAT_TONES = {
  All: { bg: '#eef9dc', edge: '#5f9c33', ink: '#10402a' },
  Climate: { bg: '#fbe2e2', edge: '#b8452f', ink: '#7a2b24' },
  Nature: { bg: '#ddf3e4', edge: '#2f7d4f', ink: '#1a5c3f' },
  Ocean: { bg: '#dbeafa', edge: '#1d5fa8', ink: '#17456f' },
  Geography: { bg: '#dcf1f2', edge: '#1f6f7a', ink: '#14505a' },
  Waste: { bg: '#fdf1c6', edge: '#b8862f', ink: '#6b4a12' },
  Forests: { bg: '#e4f4d9', edge: '#17603c', ink: '#12351f' },
}
const toneForCat = (id) => CAT_TONES[id] || CAT_TONES.All

function CatPill({ id, active, label, onClick }) {
  const tone = toneForCat(id)
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      data-cat={id}
      className="inline-flex items-center gap-2 rounded-full border-[1.5px] px-3.5 py-1.5 text-[0.8125rem] font-bold transition-colors"
      style={
        active
          ? { background: tone.bg, borderColor: tone.edge, color: tone.ink, boxShadow: `inset 0 0 0 1.5px ${tone.edge}` }
          : { background: '#ffffff', borderColor: `${tone.edge}99`, color: tone.ink }
      }
    >
      <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: tone.edge }} />
      {label}
    </button>
  )
}

function Card({ topic }) {
  const c = useC()
  const t = useT()
  const [open, setOpen] = useState(false)
  return (
    <article
      data-explainer={topic.id}
      className="learn-explainer overflow-hidden rounded-[18px] border-[2px] bg-white"
      style={{ borderColor: toneForCat(topic.category).edge }}
    >
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full items-center gap-3 p-4 text-left">
        <img
          src={`/art/ui/learn-${topic.imageKey || topic.id}.png`}
          width="80" height="48" alt="" aria-hidden="true"
          onError={(e) => { e.currentTarget.style.visibility = 'hidden' }}
          className="h-12 w-20 shrink-0 object-contain"
        />
        <div className="min-w-0 flex-1">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.04em]"
            style={{ background: toneForCat(topic.category).bg, color: toneForCat(topic.category).ink }}
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: toneForCat(topic.category).edge }} />
            {c(`cat.${topic.category}`, topic.category)}
          </span>
          <h3 className="mt-1 text-[1rem] leading-tight">{c(`t.${topic.id}.title`, topic.title)}</h3>
          {!open && <p className="truncate text-[0.8125rem] text-slate">{c(`t.${topic.id}.lede`, topic.lede)}</p>}
        </div>
        <Icon name="chevron" className={`h-4 w-4 shrink-0 text-slate transition-transform ${open ? 'rotate-90' : ''}`} strokeWidth={2.4} />
      </button>

      {open && (
        <div className="border-t border-line-soft px-4 pb-4 pt-3">
          <p className="text-[0.9375rem] font-semibold text-ink-soft">{c(`t.${topic.id}.lede`, topic.lede)}</p>
          <ul className="mt-2 space-y-1.5">
            {topic.points.map((p, i) => (
              <li key={p} className="flex gap-2 text-[0.875rem] text-ink-soft">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green" />
                {c(`t.${topic.id}.p${i}`, p)}
              </li>
            ))}
          </ul>
          <p className="mt-2.5 rounded-lg bg-leaf-3 px-3 py-2 text-[0.8125rem] text-green-deep">{c(`t.${topic.id}.fact`, topic.fact)}</p>
          {topic.source && <a href={topic.source} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs font-bold text-green-deep underline underline-offset-4">{t('learn.source')}</a>}
        </div>
      )}
    </article>
  )
}

/* Five questions per run, drawn from the whole bank. Each new run reshuffles
   so a repeat visitor does not see the same five every time. */
const SET_SIZE = 5
function drawSet() {
  const pool = [...quizQuestions]
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, SET_SIZE)
}

function Quiz({ recordQuiz, best, run = 0, onNew }) {
  const t = useT()
  const [set] = useState(drawSet)
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const q = set[i]

  const pick = (n) => {
    if (picked !== null) return
    setPicked(n)
    if (n === q.answer) setScore((s) => s + 1)
  }

  const next = () => {
    if (i + 1 >= set.length) {
      recordQuiz(score, set.length)
      setDone(true)
    } else {
      setI(i + 1)
      setPicked(null)
    }
  }

  if (done) {
    const win = score / set.length >= 0.6
    return (
      <div className="card p-5">
        <div className="flex items-center gap-4">
          <Art name={win ? 'celebrate' : 'learn'} variant="stick" className="h-20 w-28 shrink-0" />
          <div>
            <Chapter>{t('learn.result')}</Chapter>
            <p className="mt-1 text-2xl font-bold tabular-nums">
              {score} / {set.length}
            </p>
            <p className="mt-0.5 text-[0.875rem] text-slate">
              {win ? t('learn.bonusEarned', { n: QUIZ_BONUS }) : t('learn.readThen')}
            </p>
            <Btn variant="leaf" className="mt-2.5 !py-2" onClick={() => { onNew && onNew(); setI(0); setPicked(null); setScore(0); setDone(false) }}>
              {t('learn.tryAgain')}
            </Btn>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <Chapter>{t('learn.questionOf', { a: i + 1, b: set.length })}</Chapter>
        <span className="text-[0.75rem] tabular-nums text-slate">{t('learn.rightSoFar', { n: score })}</span>
      </div>
      <div className="mt-2">
        <Meter value={i} max={set.length} tone="bg-gold" />
      </div>
      <h3 className="mt-3 text-[1rem] leading-snug">{q.q}</h3>

      <div className="mt-2.5 space-y-2">
        {q.options.map((o, n) => {
          const isAns = n === q.answer
          const isPick = n === picked
          const shown = picked !== null
          let cls = 'border-line bg-panel hover:border-leaf-edge hover:bg-leaf-3'
          if (shown && isAns) cls = 'border-leaf-edge bg-leaf text-green-deep'
          else if (shown && isPick) cls = 'border-rose/50 bg-[#fbe7ec]'
          return (
            <button
              key={o}
              type="button"
              onClick={() => pick(n)}
              disabled={shown}
              className={`flex w-full items-center gap-2.5 rounded-xl border-[1.5px] px-3 py-2.5 text-left text-[0.875rem] font-medium transition-colors ${cls}`}
            >
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-current/30 text-[0.625rem] font-bold">
                {shown && isAns ? <Icon name="check" className="h-2.5 w-2.5" strokeWidth={3.4} /> : String.fromCharCode(65 + n)}
              </span>
              {o}
            </button>
          )
        })}
      </div>

      {picked !== null && <p className="mt-2.5 rounded-lg bg-leaf-3 px-3 py-2 text-[0.8125rem] text-green-deep">{q.why}</p>}

      <div className="mt-3 flex justify-end">
        <Btn variant="leaf" onClick={next} disabled={picked === null} className="!py-2 disabled:opacity-40">
          {i + 1 >= set.length ? t('learn.seeResult') : t('learn.next')}
          <Icon name="arrow" className="h-4 w-4" />
        </Btn>
      </div>
    </div>
  )
}

export default function Learn({ quiz, recordQuiz, go }) {
  const t = useT()
    const c = useC()
  const [cat, setCat] = useState('All')
  const [run, setRun] = useState(0)
  const seenRounds = useRef([0])
  const [explainerRound, setExplainerRound] = useState(0)
  const banks = useMemo(() => [learnTopics, ...knowledgeRounds], [])
  const topicBank = banks[explainerRound]
  const list = useMemo(() => (cat === 'All' ? topicBank : topicBank.filter((topic) => topic.category === cat)), [cat, topicBank])
  const [factDeck, setFactDeck] = useState(() => [...originalFacts, ...shuffled(extraFacts)])
  const [factRound, setFactRound] = useState(0)
  const shownFacts = factDeck.slice(factRound * 4, factRound * 4 + 4)
  const refreshFacts = () => {
    if ((factRound + 1) * 4 >= factDeck.length) {
      setFactDeck(shuffled(learnFactBank)); setFactRound(0)
    } else setFactRound(n => n + 1)
  }
  /* Each bank now mixes six themes, and the visited list stops a bank coming
     round twice until all seven have shown, so repeated presses keep handing
     the reader different subjects instead of the same two. */
  const openFreshContent = () => {
    setExplainerRound((round) => {
      const total = banks.length
      let next = (round + 1) % total
      for (let step = 1; seenRounds.current.includes(next) && step < total; step += 1) {
        next = (round + 1 + step) % total
      }
      if (seenRounds.current.length >= total) seenRounds.current = [round]
      seenRounds.current.push(next)
      return next
    })
    setCat('All')
    requestAnimationFrame(() => {
      const section = document.getElementById('learn-explainers')
      section?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      section?.focus({ preventScroll: true })
    })
  }
  const featured = videos[0]
  const others = videos.slice(1)

  return (
    <div className="route-view">
      <section className="shell pt-4 md:pt-6">
        <div className="overflow-hidden rounded-[22px] border-[1.5px] border-line">
          <TopArt variant="learn" />
        </div>
      </section>

      <section className="shell mt-4">
        <Chapter>{t('learn.chapter')}</Chapter>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <h1 className="display max-w-xl text-[2.1rem] md:text-[2.7rem]">
            <span className="doodle-underline">{t('learn.title')}</span>
          </h1>
          <Art name="learn" variant="stick" className="h-20" />
          <Btn onClick={openFreshContent}>{t('learn.newContent')}</Btn>
        </div>
      </section>

      <section id="learn-explainers" tabIndex={-1} className="shell mt-5 scroll-mt-28 pb-7">
        <div className="mb-3 border-b-[1.5px] border-line pb-3">
          <Chapter>{t('learn.explainers')}</Chapter>
          <p role="status" className="sr-only">{explainerRound > 0 ? t('learn.freshReady') : ''}</p>
        </div>
        <div className="mb-3.5 flex flex-wrap gap-2">
          {learnCategories.map((k) => (
            <CatPill key={k} id={k} active={cat === k} onClick={() => setCat(k)} label={c(`cat.${k}`, k)} />
          ))}
        </div>
        <div className="learn-explainer-list">
          {list.map((t) => (
            <Card key={t.id} topic={t} />
          ))}
        </div>
      </section>

      <Flashcards go={go} />

      <section className="shell pb-7">
        <div className="mb-3 border-b-[1.5px] border-line pb-3">
          <Chapter>{t('learn.goDeeper')}</Chapter>
        </div>
        <a
          href="https://climatescience.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-[18px] border-[1.5px] border-line bg-lilac p-3.5 transition-colors hover:border-leaf-2 sm:p-4"
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-[1.0625rem] sm:text-[1.1875rem]">ClimateScience</h3>
            <span className="hidden shrink-0 items-center gap-1.5 pt-1 text-[0.8125rem] font-bold text-green-deep sm:inline-flex">
              climatescience.org
              <Icon name="external" className="h-3.5 w-3.5" strokeWidth={2.4} />
            </span>
          </div>
          <p className="mt-1 text-[0.8125rem] text-slate">Free courses, plus a global youth olympiad.</p>

          {/* Their own course illustration, straight from climatescience.org,
              sitting under the wordmark and scaled up from the old 64px chip. */}
          <div className="mt-3 overflow-hidden rounded-[14px] border-[1.5px] border-[var(--color-plum-edge)] bg-[var(--color-plum)]">
            <img
              src="/art/ui/climatescience-course.webp"
              alt="ClimateScience course illustration: a cutaway Earth with its core, waves, rain, sun and leaves."
              loading="lazy"
              className="mx-auto block h-auto w-full max-w-[212px] object-contain sm:max-w-[244px]"
            />
          </div>

          <span className="mt-3 inline-flex items-center gap-1.5 text-[0.8125rem] font-bold text-green-deep sm:hidden">
            climatescience.org
            <Icon name="external" className="h-3.5 w-3.5" strokeWidth={2.4} />
          </span>
        </a>
      </section>

      <section className="shell pb-7">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2 border-b-[1.5px] border-line pb-3">
          <div>
            <Chapter>{t('learn.watch')}</Chapter>
            <h2 className="mt-1 text-xl">{t('learn.shortLessons')}</h2>
          </div>
          <span className="text-[0.75rem] font-semibold text-slate">Khan Academy</span>
        </div>
        <div className="overflow-hidden rounded-[18px] border-[1.5px] border-line bg-chalk">
          <div className="relative aspect-video w-full overflow-hidden bg-chalk">
            <img
              src={`https://i.ytimg.com/vi/${featured.id}/hqdefault.jpg`}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-70"
            />
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${featured.id}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1`}
              title={featured.title}
              allow="autoplay; encrypted-media; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>
        <p className="mt-2 text-[0.8125rem] font-bold text-ink-soft">
          {featured.title}
          <span className="font-normal text-slate"> · {featured.topic} · {featured.length}</span>
        </p>

        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {others.map((v, n) => (
            <article
              key={v.id}
              className={`overflow-hidden rounded-[18px] border-[1.5px] border-line ${['bg-mint-tint', 'bg-tan', 'bg-blush'][n % 3]}`}
            >
              <div className="relative aspect-video w-full overflow-hidden bg-chalk">
                <img
                  src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-70"
                />
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${v.id}?rel=0&modestbranding=1`}
                  title={v.title}
                  loading="lazy"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
              <div className="p-3">
                <p className="text-[0.625rem] font-bold uppercase tracking-[0.08em] text-slate">
                  {v.topic} · {v.length}
                </p>
                <h3 className="mt-0.5 text-[0.9375rem] leading-snug">{v.title}</h3>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-3 flex flex-col gap-2.5 rounded-[18px] border-[1.5px] border-line bg-butter p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-[0.875rem] leading-snug text-ink-soft">
            Every lesson here is free, ad free, and made by Khan Academy.
          </p>
          <a
            href="https://www.khanacademy.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-[1.5px] border-leaf-edge bg-leaf px-4 py-2 text-[0.875rem] font-bold text-ink transition-colors hover:bg-leaf-2"
          >
            khanacademy.org
            <Icon name="external" className="h-3.5 w-3.5" strokeWidth={2.4} />
          </a>
        </div>
      </section>

      <section id="learn-fresh-content" tabIndex={-1} className="shell scroll-mt-28 pb-7">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3 border-b-[1.5px] border-line pb-3">
          <div>
            <Chapter>{t('home.didYouKnow')}</Chapter>
            <h2 className="mt-1 text-xl">{t('home.fourThings')}</h2>
          </div>
          <Btn onClick={refreshFacts}>{t('learn.refresh')}</Btn>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {shownFacts.map((f, n) => (
            <div key={f.text} className={`rounded-[18px] border-[1.5px] border-line p-3.5 ${['bg-blush', 'bg-mint-tint', 'bg-sky-tint', 'bg-lilac'][n % 4]}`}>
              <div className="fact-sketch">
                <AbstractArt seed={f.text} theme={f.sketch || 'forest'} className="h-full w-full" />
              </div>
              <p className="mt-1.5 text-[0.8125rem] leading-snug text-ink-soft">{c(f.translationKey, f.text)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell pb-7">
        <div className="mb-3 flex items-end justify-between border-b-[1.5px] border-line pb-3">
          <div>
            <Chapter>{t('learn.knowledgeCheck')}</Chapter>
            <h2 className="mt-1 text-xl">{t('learn.fiveQ', { n: QUIZ_BONUS })}</h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[0.75rem] text-slate">Best {quiz.best}/{SET_SIZE}</span>
            <button
              type="button"
              onClick={() => setRun((r) => r + 1)}
              className="rounded-full border-[1.5px] border-line bg-panel px-2.5 py-1 text-[0.75rem] font-bold text-green-deep transition-colors hover:border-leaf-edge hover:bg-leaf-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-deep"
            >
              {t('quiz.newSet')}
            </button>
          </div>
        </div>
        <div className="grid gap-3">
          <Quiz key={run} recordQuiz={recordQuiz} best={quiz.best} run={run} onNew={() => setRun((r) => r + 1)} />
        </div>
      </section>

      <section className="shell pb-10">
        <button
          type="button"
          onClick={() => go('discover')}
          className="cta-act group w-full rounded-[24px] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-deep"
        >
          <span className="cta-act-inner flex flex-wrap items-center justify-between gap-4">
            <span className="min-w-0">
              <Chapter className="cta-act-kicker">{t('learn.next')}</Chapter>
              <span className="display cta-act-title mt-1 block text-[1.5rem] leading-[1.08] sm:text-[1.9rem]">
                {t('learn.findWay')}
              </span>
            </span>
            <span aria-hidden="true" className="cta-act-badge">
              <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6.5 16h17" />
                <path d="M16.5 9l7 7-7 7" />
              </svg>
            </span>
          </span>
          <span aria-hidden="true" className="cta-act-rule">
            <span /><span /><span />
          </span>
        </button>
      </section>
    </div>
  )
}
