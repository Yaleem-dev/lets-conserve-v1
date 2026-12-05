import { useMemo, useState } from 'react'
import { Art, Doodle, Icon, HeroArt, TopArt } from '../components/StickmanArt.jsx'
import GlobeSpin from '../components/GlobeSpin.jsx'
import EcoCreaturesQuiz from '../components/EcoCreaturesQuiz.jsx'
import { ElNinoTeaser } from './ElNino.jsx'
import { NewsTeaser } from './News.jsx'
import { AITeaser } from './AIEnvironment.jsx'
import { HeaderSketch } from '../components/HeaderSketch.jsx'
import { AbstractArt } from '../components/AbstractArt.jsx'
import SaveProgress from '../components/SaveProgress.jsx'
import VideoPlayer from '../components/VideoPlayer.jsx'
import { factsPool } from '../data/factpool.js'
import { Btn, Chapter, Chip, LangNotice } from '../components/ui.jsx'
import { organizations, resources, DONATE_URL } from '../data/content.js'
import { useT, useC } from '../i18n.jsx'

export default function Home({ quest, points, isDone, toggleQuest, go, week }) {
  const t = useT()
    const c = useC()
  const [flash, setFlash] = useState(false)
  const [copied, setCopied] = useState(false)
  // Shuffle once per cycle; show every fact before starting a new cycle.
  const shuffleFacts = () => {
    const pool = [...factsPool]
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[pool[i], pool[j]] = [pool[j], pool[i]]
    }
    return pool
  }
  const [factDeck, setFactDeck] = useState(shuffleFacts)
  const [factRound, setFactRound] = useState(0)
  const shownFacts = factDeck.slice(factRound * 4, factRound * 4 + 4)
  const newFacts = () => {
    if ((factRound + 1) * 4 >= factDeck.length) {
      setFactDeck(shuffleFacts())
      setFactRound(0)
    } else setFactRound(n => n + 1)
  }

  const copyEmail = async () => {
    const email = 'team-tariqlawal@proton.me'
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      window.prompt('Copy this address', email)
    }
  }
  const done = isDone(quest.id)

  const handle = () => {
    toggleQuest(quest.id)
    if (!done) {
      setFlash(true)
      window.setTimeout(() => setFlash(false), 1800)
    }
  }

  const cards = [
    { view: 'learn', scene: 'learn', title: t('nav.learn'), line: t('home.cardLearn'), tone: 'bg-leaf-3' },
    { view: 'discover', scene: 'community', title: t('nav.discover'), line: t('home.cardAct'), tone: 'bg-sky-tint' },
    { view: 'explore', scene: 'explore', title: t('nav.explore'), line: t('home.cardRes'), tone: 'bg-blush' },
  ]

  const featured = useMemo(
    () => [
      { name: 'Sierra Club', region: 'United States', dot: '#2f7d4f' },
      { name: 'The Wildlife Trusts', region: 'United Kingdom', dot: '#b8862f' },
      { name: 'Wildlife and Environment Society of South Africa (WESSA)', region: 'South Africa', dot: '#1d5fa8' },
      { name: 'Nigerian Conservation Foundation (NCF)', region: 'Nigeria', dot: '#b8452f' },
    ],
    [],
  )

  return (
    <div className="route-view">
      {/* ---------------------------- HERO ---------------------------- */}
      <section className="shell pt-4 md:pt-6">
        <div className="overflow-hidden rounded-[22px] border-[1.5px] border-line bg-paper">
          <HeaderSketch variant="home" className="h-28 w-full sm:h-36 md:h-44" />
        </div>
      </section>

      <section className="shell mt-3 md:mt-4">
        <div
          className="relative overflow-hidden rounded-[22px] border-[1.5px] px-5 py-6 text-center sm:px-6 sm:py-8 md:px-10 md:py-10"
          style={{ background: 'linear-gradient(180deg, #eaf6ff 0%, #d8ecfb 100%)', borderColor: '#a9cdea' }}
        >
          <GlobeSpin className="relative z-10 mx-auto mb-3 h-16 w-16 sm:absolute sm:right-1 sm:top-1/2 sm:mb-0 sm:h-24 sm:w-24 sm:-translate-y-1/2 md:right-4 md:h-32 md:w-32" />
          <Chapter>{t('home.welcome')}</Chapter>
          <h1
            className="display mx-auto mt-3 max-w-2xl sm:pr-20 md:pr-28"
            style={{ fontSize: 'clamp(1.45rem, 6.2vw, 2.9rem)', color: '#12406e' }}
          >
            {t('home.heroA')}
            <br />
            {t('home.heroB')} <span className="text-brand-green">{t('home.heroC')}</span>
          </h1>
        </div>
      </section>

      {/* --------------------------- THE FILM ------------------------ */}
      <section className="shell mt-4" aria-label="Earth, by Lil Dicky">
        <div className="mx-auto w-full max-w-[400px] overflow-hidden rounded-[16px] border-[1.5px] border-line bg-chalk p-1.5 sm:max-w-[460px]">
          <VideoPlayer
            videoId="S2SMvfGe72U"
            start={302}
            title="Lil Dicky, Earth (clean censored version)"
          />
        </div>
      </section>

      {/* ----------------- RAINBOW, THE THREE LINES, ACTIONS ---------- */}
      <section className="shell mt-4">
        <div className="card relative overflow-hidden p-5">
          <div className="grid items-center gap-5 md:grid-cols-[0.85fr_1.15fr]">
            <HeroArt className="mx-auto h-32 w-full max-w-[240px] sm:h-40" />
            <div className="min-w-0">
              <p className="flex flex-col gap-0.5 text-[1rem] font-bold leading-snug">
                <span className="text-brand-blue">{t('home.line1')}</span>
                <span className="text-blush-ink">{t('home.line2')}</span>
                <span className="text-mint-ink">{t('home.line3')}</span>
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Btn variant="warm" onClick={() => go('quest')}>
                  {t('home.weekQuest')}
                  <Icon name="arrow" className="h-4 w-4" />
                </Btn>
                <Btn variant="leaf" onClick={() => go('learn')}>
                  {t('home.startLearning')}
                </Btn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------- WEEKLY QUEST ---------------------- */}
      <section className="shell mt-4">
        <div className="card relative overflow-hidden p-5">
          <div className="grid items-center gap-4 sm:grid-cols-[1fr_auto]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Chip tone="gold">{t('home.thisWeek')}</Chip>
                <span className="text-[0.75rem] font-semibold text-slate">{week.label}</span>
              </div>
              <h2 className="mt-2 text-[1.4rem] md:text-[1.6rem]">{c(`q.${quest.id}.title`, quest.title)}</h2>
              <p className="mt-0.5 text-[0.9375rem] text-ink-soft">{c(`q.${quest.id}.text`, quest.text)}</p>
              <div className="mt-3.5 flex flex-wrap items-center gap-3">
                <Btn variant="leaf" onClick={handle} aria-pressed={done}>
                  <Icon name={done ? 'check' : 'arrow'} className="h-4 w-4" strokeWidth={2.6} />
                  {done ? t('home.done') : t('home.markComplete')}
                </Btn>
                <span className="text-[0.8125rem] font-bold text-green-deep">+{quest.points} {t('home.points')}</span>
              </div>
            </div>
            <img
              src={quest.img}
              alt={quest.title}
              loading="lazy"
              decoding="async"
              width="760"
              height="507"
              className="h-24 w-full rounded-[14px] object-cover sm:w-40"
            />
          </div>

        </div>
      </section>

      {/* ----------------------- ECO-CREATURES QUIZ ------------------ */}
      <section className="shell mt-5">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2 border-b-[1.5px] border-line pb-3">
          <div>
            <Chapter>{t('home.creatures')}</Chapter>
            <h2 className="mt-1 text-xl">{t('home.creatureQ')}</h2>
          </div>
        </div>
        <EcoCreaturesQuiz />
      </section>
      <ElNinoTeaser go={go} />
      <NewsTeaser go={go} />
      <AITeaser go={go} />

      {/* -------------------------- ENTRY CARDS ---------------------- */}
      <section className="shell mt-4 pb-7">
        <div className="grid gap-3 sm:grid-cols-3">
          {cards.map((c) => (
            <button
              key={c.view}
              type="button"
              onClick={() => go(c.view)}
              className={`group relative overflow-hidden rounded-[18px] border-[1.5px] border-line p-4 text-left transition-transform hover:-translate-y-0.5 ${c.tone}`}
            >
              <Art name={c.scene} variant="stick" className="h-20" />
              <div className="mt-2 flex items-center justify-between">
                <h3 className="text-[1.0625rem]">{c.title}</h3>
                <Icon name="arrow" className="h-4 w-4 text-green-deep transition-transform group-hover:translate-x-1" strokeWidth={2.4} />
              </div>
              <p className="text-[0.8125rem] text-ink-soft">{c.line}</p>
            </button>
          ))}
        </div>
      </section>

      {/* --------------------------- DIRECTORY TEASE ----------------- */}
      <section className="shell pb-8">
        <div className="mb-3.5 flex items-end justify-between border-b-[1.5px] border-line pb-3">
          <div>
            <Chapter>{t('nav.discover')}</Chapter>
            <h2 className="mt-1 text-xl">{t('home.orgs')}</h2>
          </div>
          <button type="button" onClick={() => go('discover')} className="text-[0.8125rem] font-bold text-green-deep underline decoration-leaf-2 decoration-2 underline-offset-4">
            {t('home.fullDirectory')}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {featured.map((x, i) => (
            <div key={x.name} className={`flex flex-col rounded-[18px] border-[1.5px] border-line p-3.5 ${['bg-leaf-3', 'bg-gold-tint', 'bg-mint-tint', 'bg-blush'][i]}`}>
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: x.dot }} />
              <p className="mt-2 line-clamp-3 text-[0.8125rem] font-bold leading-snug">{x.name}</p>
              <p className="text-[0.6875rem] font-semibold text-slate">{x.region}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ----------------------------- FACTS ------------------------- */}
      <section className="shell pb-12">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2 border-b-[1.5px] border-line pb-3">
          <div>
            <Chapter>{t('home.didYouKnow')}</Chapter>
            <h2 className="mt-1 text-xl">{t('home.fourThings')}</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={newFacts}
              className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-leaf-edge bg-leaf-3 px-3 py-1.5 text-[0.8125rem] font-bold text-green-deep transition-colors hover:bg-leaf focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-deep"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v4h-4" />
              </svg>
              {t('home.newFacts')}
            </button>
            <button type="button" onClick={() => go('learn')} className="inline-flex items-center gap-1.5 text-[0.8125rem] font-bold text-green-deep">
              {t('home.moreInLearn')}
              <Icon name="arrow" className="h-3.5 w-3.5" strokeWidth={2.4} />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {shownFacts.map((f, i) => (
            <div
              key={f.text}
              className={`rounded-[18px] border-[1.5px] border-line p-3.5 ${['bg-blush', 'bg-mint-tint', 'bg-sky-tint', 'bg-lilac'][i % 4]}`}
            >
              <div className="fact-sketch">
                <AbstractArt seed={f.text} theme={f.sketch || 'forest'} className="h-full w-full" />
              </div>
              <p className="mt-1.5 text-[0.8125rem] font-semibold leading-snug text-ink-soft">{c(`factpool.${factsPool.indexOf(f)}`, f.text)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------- DIARY NUDGE ----------------------- */}
      <section className="shell pb-6">
        <button
          type="button"
          onClick={() => {
            go('quest')
            window.setTimeout(() => {
              const el = document.getElementById('diary')
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }, 90)
          }}
          className="flex w-full flex-wrap items-center justify-between gap-4 rounded-[20px] border-[1.5px] border-line bg-gold-tint p-5 text-left"
        >
          <div className="min-w-0 flex-1">
            <Chip tone="gold">{t('diary.kicker')}</Chip>
            <h2 className="mt-2 text-xl">{t('home.diaryNudgeTitle')}</h2>
            <p className="mt-1 max-w-lg text-sm text-ink-soft">{t('home.diaryNudgeText')}</p>
            <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-green-deep underline underline-offset-4">
              {t('home.diaryNudgeCta')}
              <Icon name="arrow" className="h-4 w-4" />
            </span>
          </div>
          <svg width="112" height="88" viewBox="0 0 112 88" fill="none" aria-hidden="true" className="h-20 w-28 shrink-0" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 12h54a6 6 0 0 1 6 6v54a6 6 0 0 1-6 6H14Z" stroke="#b8862b" strokeWidth="2.2" />
            <path d="M74 18h22v62H74" stroke="#b8862b" strokeWidth="2.2" />
            <path d="M6 12h8v66H6" stroke="#8fbf5f" strokeWidth="2.2" />
            <path d="M26 28h34M26 40h34M26 52h26" stroke="#2f7d46" strokeWidth="1.8" />
            <path d="M26 64c6-6 12 2 18-4" stroke="#1d5fa8" strokeWidth="1.8" />
            <circle cx="62" cy="68" r="4" stroke="#d9711f" strokeWidth="1.8" />
          </svg>
        </button>
      </section>

      <SaveProgress />

      {/* ---------------------------- SUPPORT ------------------------- */}
      <section className="shell pb-10">
        <div className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <Chapter>{t('home.supportUs')}</Chapter>
            <p className="mt-1 max-w-md text-[0.9375rem] leading-snug text-ink-soft">
              {t('home.supportLine')}
            </p>
            <a
              href="mailto:team-tariqlawal@proton.me"
              className="mt-1.5 inline-block break-all text-[0.8125rem] font-bold text-green-deep underline decoration-leaf-2 decoration-2 underline-offset-4 hover:text-green"
            >
              team-tariqlawal@proton.me
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-warm-edge bg-warm px-4 py-2 text-[0.9375rem] font-bold text-warm-ink transition-colors hover:bg-warm-2"
            >
              <Icon name="arrow" className="h-4 w-4" strokeWidth={2.4} />
              Donate
            </a>
            <button
              type="button"
              onClick={() => go('support')}
              className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-leaf-edge bg-leaf px-4 py-2 text-[0.9375rem] font-bold text-green-deep transition-colors hover:bg-leaf-2"
            >
              {t('home.supportUs')}
            </button>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-panel px-4 py-2 text-[0.9375rem] font-bold text-green-deep transition-colors hover:border-leaf-2 hover:bg-leaf-3"
            >
              {copied ? t('home.copied') : t('home.copyEmail')}
            </button>
          </div>
        </div>
        <p aria-live="polite" className="sr-only">{copied ? 'Email address copied' : ''}</p>
      </section>
    </div>
  )
}
