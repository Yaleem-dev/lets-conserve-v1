import { Component, useContext, useEffect, useMemo, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { LookDefs, Icon, Scene, Doodle, EarthMark } from './components/StickmanArt.jsx'
import { Points, Meter, Btn } from './components/ui.jsx'
import { useProgress, currentWeek } from './hooks/useProgress.js'
import { quests, badges } from './data/content.js'
import Home from './views/Home.jsx'
import Learn from './views/Learn.jsx'
import Discover from './views/Discover.jsx'
import Quest from './views/Quest.jsx'
import Explore from './views/Explore.jsx'
import ElNino from './views/ElNino.jsx'
import News from './views/News.jsx'
import AIEnvironment from './views/AIEnvironment.jsx'
import FlashcardsPage from './views/FlashcardsPage.jsx'
import IntroSplash from './components/IntroSplash.jsx'
import Founder from './views/Founder.jsx'
import Support from './views/Support.jsx'
import { LangCtx, LangSelect, LangDirSync, LANGS, makeT, makeC, useContentReady } from './i18n.jsx'


/* A single view failing should never blank the whole app: show a small
   recoverable panel instead of a white screen. */
class Boundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error) {
    if (typeof console !== 'undefined') console.error('view error:', error)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="shell py-10" data-error-boundary="true">
          <div className="card p-6">
            <p className="chapter text-slate">{this.props.tr('error.kicker')}</p>
            <h2 className="mt-2 text-xl">{this.props.tr('error.title')}</h2>
            <p className="mt-1 text-[0.9375rem] text-ink-soft">
              {this.props.tr('error.body')}
            </p>
            <button
              type="button"
              onClick={() => this.setState({ error: null })}
              className="mt-3 rounded-full border-[1.5px] border-leaf-edge bg-leaf px-5 py-2.5 text-sm font-bold text-green-deep"
            >
              {this.props.tr('error.retry')}
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

const TABS = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'learn', label: 'Learn', icon: 'learn' },
  { id: 'discover', label: 'Discover', icon: 'discover' },
  { id: 'quest', label: 'Quest', icon: 'quest' },
  { id: 'explore', label: 'Explore', icon: 'explore' },
]

const VALID = new Set([...TABS.map((t) => t.id), 'el-nino', 'news', 'ai-environment', 'flashcards', 'founder', 'support'])

/* One section, one real path. "/" is home, every other view owns a clean
   top-level path, so the address bar never shows a hash. The host rewrites
   unknown paths back to index.html (see vercel.json), which is what makes a
   direct hit on /founder survive a refresh. */
const PATHS = {
  home: '/',
  learn: '/learn',
  discover: '/discover',
  quest: '/quest',
  explore: '/explore',
  'el-nino': '/el-nino',
  news: '/news',
  'ai-environment': '/ai-environment',
  flashcards: '/flashcards',
  founder: '/founder',
  support: '/support',
}

const VIEW_FOR_PATH = Object.fromEntries(Object.entries(PATHS).map(([id, path]) => [path, id]))

export function pathFor(id) {
  return PATHS[id] || '/'
}

function pathOf(loc) {
  const raw = loc.pathname.replace(/\/+$/, '')
  return raw === '' ? '/' : raw
}

/* An old #learn link the founder may still have shared: honour it once, then
   replace it with the clean path. */
function legacyHashId(loc) {
  const h = (loc.hash || '').replace('#', '').trim()
  return VALID.has(h) ? h : null
}

function initialView() {
  const legacy = legacyHashId(window.location)
  if (legacy) return legacy
  return VIEW_FOR_PATH[pathOf(window.location)] || 'home'
}

function AppInner() {
  const { t: tr, lang } = useContext(LangCtx)
  const [view, setView] = useState(initialView)
  const [menu, setMenu] = useState(false)
  const week = useMemo(() => currentWeek(), [])
  const { points, quiz, isDone, toggleQuest, recordQuiz, reset } = useProgress(quests)

  useEffect(() => {
    /* legacy /#learn -> /learn, without leaving a hash in the address bar */
    const legacy = legacyHashId(window.location)
    if (legacy) window.history.replaceState({ view: legacy }, '', pathFor(legacy))

    const onPop = () => {
      setView(initialView())
      setMenu(false)
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const go = (id) => {
    if (!VALID.has(id)) return
    setView(id)
    setMenu(false)
    const path = pathFor(id)
    if (pathOf(window.location) !== path) window.history.pushState({ view: id }, '', path)
    window.scrollTo({ top: 0 })
  }

  /* real hrefs, so a nav link can be copied, opened in a new tab or indexed,
     while a plain left click still swaps the view without a reload */
  const linkProps = (id) => ({
    href: pathFor(id),
    onClick: (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
      e.preventDefault()
      go(id)
    },
  })

  useEffect(() => {
    const label = tr(`nav.${view}`)
    document.title = view === 'home' ? `Let’s Conserve | ${tr('app.description')}` : `${label} | Let’s Conserve`
  }, [view, tr, lang])

  const featured = quests[week.index % quests.length]
  const max = quests.reduce((s, q) => s + q.points, 0) + 25
  const next = badges.find((b) => points < b.at)

  return (
    <div className="min-h-screen">
      <IntroSplash />
      <Analytics />
      <LangDirSync />
      <LookDefs />

      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-chalk focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-paper">
        {tr('skip.content')}
      </a>

      {/* --------------------------- HEADER --------------------------- */}
      <header className="sticky top-0 z-40 border-b-[1.5px] border-line bg-page">
        <div className="shell">
          <div className="flex h-16 items-center justify-between gap-2">
            <button type="button" onClick={() => go('home')} className="flex min-w-0 items-center gap-2 md:gap-2.5" aria-label={tr('home.letsHome')}>
              <EarthMark className="h-9 w-9 shrink-0" />
              <span className="text-left leading-none">
                <span className="block truncate text-[0.9375rem] font-bold tracking-tight text-brand-green sm:text-[1.0625rem]">Let’s Conserve</span>
              </span>
            </button>

            <nav aria-label={tr('nav.primary')} className="hidden items-center gap-0.5 md:flex">
              {TABS.map((t) => (
                <a
                  key={t.id}
                  {...linkProps(t.id)}
                  aria-current={view === t.id ? 'page' : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[0.875rem] font-bold transition-colors ${
                    view === t.id ? 'bg-leaf text-green-deep shadow-[inset_0_0_0_1.5px_var(--color-leaf-edge)]' : 'text-ink-soft hover:bg-leaf-3 hover:text-green-deep'
                  }`}
                >
                  {tr(`nav.${t.id}`)}
                </a>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-1.5">
              <LangSelect />
              <Points points={points} className="hidden sm:inline-flex" />
              <button
                type="button"
                onClick={() => setMenu(!menu)}
                aria-expanded={menu}
                aria-label={tr('menu.label')}
                className="flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-line bg-card/70 text-ink md:hidden"
              >
                <Icon name={menu ? 'close' : 'menu'} className="h-4 w-4" strokeWidth={2.4} />
              </button>
            </div>
          </div>
        </div>


        {menu && (
          <nav aria-label={tr('nav.mobile')} className="border-t-[1.5px] border-line bg-card md:hidden">
            <div className="shell py-2">
              {TABS.map((t) => (
                <a
                  key={t.id}
                  {...linkProps(t.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2.5 text-left text-[0.9375rem] font-bold ${
                    view === t.id ? 'bg-leaf text-green-deep shadow-[inset_0_0_0_1.5px_var(--color-leaf-edge)]' : 'text-ink-soft'
                  }`}
                >
                  <Icon name={t.icon} className="h-4 w-4" />
                  {tr(`nav.${t.id}`)}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main id="main">
        <Boundary key={view} tr={tr}>
        {view === 'home' && (
          <Home quest={featured} points={points} isDone={isDone} toggleQuest={toggleQuest} go={go} week={week} />
        )}
        {view === 'learn' && <Learn quiz={quiz} recordQuiz={recordQuiz} go={go} />}
        {view === 'discover' && <Discover go={go} />}
        {view === 'quest' && (
          <Quest points={points} isDone={isDone} toggleQuest={toggleQuest} week={week} reset={reset} go={go} />
        )}
        {view === 'explore' && <Explore go={go} />}
        {view === 'el-nino' && <ElNino go={go} />}
        {view === 'news' && <News go={go} />}
        {view === 'ai-environment' && <AIEnvironment go={go} />}
        {view === 'flashcards' && <FlashcardsPage go={go} />}
        {view === 'founder' && <Founder go={go} />}
        {view === 'support' && <Support go={go} />}
        </Boundary>
      </main>

      {/* --------------------------- FOOTER --------------------------- */}
      <footer className="site-footer mt-3 overflow-hidden border-t-[1.5px] border-line bg-chalk text-paper">
        {/* The floating feedback pill is fixed to the bottom right of the
            viewport, so the footer keeps a matching strip of clear space under
            its last row. Without it the pill sits on top of "Support us". */}
        <div className="shell pb-24 pt-8 sm:pb-20">
          <div className="footer-art-panel mb-7">
            <img src="/art/ui/footer-horizon.png" width="320" height="90" alt="" aria-hidden="true" className="block h-20 w-full max-w-[520px] object-contain" />
          </div>
          <div className="footer-columns">
            <div>
              <div className="flex items-center gap-2.5">
                <img src="/art/ui/footer-mark.png" width="24" height="24" alt="" aria-hidden="true" className="h-6 w-6 shrink-0" />
                <span className="text-[0.9375rem] font-bold text-leaf">Let’s Conserve</span>
              </div>
              <p className="mt-2 max-w-xs text-[0.8125rem] leading-relaxed text-paper/80">
                {tr('app.description')}.
              </p>
              <div className="mt-3 w-full max-w-[240px]">
                <img src="/art/ui/footer-symbols.png" width="240" height="32" alt="" aria-hidden="true" className="block h-8 w-full object-contain object-left" />
              </div>
            </div>

            <div>
              <p className="chapter mb-2.5 text-leaf">{tr('footer.sections')}</p>
              <ul className="space-y-1.5">
                {TABS.filter((t) => t.id !== 'home').map((t) => (
                  <li key={t.id}>
                    <a {...linkProps(t.id)} className="text-[0.8125rem] text-paper/85 hover:text-leaf">
                      {tr(`nav.${t.id}`)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="chapter mb-2.5 text-leaf">{tr('footer.about')}</p>
              <ul className="space-y-1.5">
                <li>
                  <a {...linkProps('founder')} className="text-[0.8125rem] text-paper/85 hover:text-leaf">
                    {tr('nav.founder')}
                  </a>
                </li>
                <li>
                  <a {...linkProps('support')} className="text-[0.8125rem] text-paper/85 hover:text-leaf">
                    {tr('footer.support')}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="chapter mb-2.5 text-leaf">{tr('footer.startHere')}</p>
              <p className="text-[0.8125rem] leading-relaxed text-paper/80">
                {tr('footer.understand')}
              </p>
              <Btn variant="warm" className="mt-3 !px-4 !py-2 !text-[0.8125rem]" onClick={() => go('quest')}>
                {tr('home.weekQuest')}
                <Icon name="arrow" className="h-3.5 w-3.5" />
              </Btn>
            </div>
          </div>

          <div className="footer-bottom mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-paper/12 pt-4">
            <a
              href="https://yaleem-dev.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold text-paper/90 underline decoration-leaf/60 decoration-1 underline-offset-4 transition-colors hover:text-leaf hover:decoration-leaf"
            >
              {tr('footer.collab')}
              <Icon name="external" className="h-3 w-3" />
            </a>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSdJVaSxzIgQorXD924EEiFDmvdgn4j2e5OHPmKWb947XK-VJg/viewform"
                target="_blank"
                rel="noopener noreferrer"
                data-feedback-link
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-[1.5px] border-leaf bg-leaf px-3.5 py-1.5 text-[0.75rem] font-bold text-green-deep transition-colors hover:bg-leaf-2"
              >
                <Icon name="hand" className="h-3.5 w-3.5" strokeWidth={2} />
                Give us feedback
                <Icon name="external" className="h-3 w-3" strokeWidth={2.4} />
              </a>
              <a
                href="mailto:team-tariqlawal@proton.me"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-[1.5px] border-paper/25 px-3.5 py-1.5 text-[0.75rem] font-bold text-paper/90 transition-colors hover:border-leaf hover:bg-leaf hover:text-ink"
              >
                {tr('footer.support')}
                <Icon name="arrow" className="h-3 w-3" strokeWidth={2.4} />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Always reachable, on every page: a reader who hits a bug or has an idea
          should not have to scroll to the footer to tell us. */}
      <a
        href="https://docs.google.com/forms/d/e/1FAIpQLSdJVaSxzIgQorXD924EEiFDmvdgn4j2e5OHPmKWb947XK-VJg/viewform"
        target="_blank"
        rel="noopener noreferrer"
        data-feedback-float
        className="group fixed bottom-4 right-4 z-[90] inline-flex items-center gap-2 rounded-full border-[1.5px] border-leaf-edge bg-leaf px-4 py-2.5 text-[0.8125rem] font-bold text-green-deep shadow-[0_6px_20px_rgba(15,35,24,0.28)] transition-transform hover:-translate-y-0.5 hover:bg-leaf-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-deep sm:text-[0.875rem]"
      >
        <Icon name="hand" className="h-4 w-4" strokeWidth={2.2} />
        Give us feedback
      </a>
    </div>
  )
}

/* The chosen language sits above the app so every view reads one table.
   It is remembered on this device only, never sent anywhere. */
function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem('lc-lang')
      return LANGS.some((l) => l.id === saved) ? saved : 'en'
    } catch {
      return 'en'
    }
  })
  const setLang = (id) => {
    if (!LANGS.some((l) => l.id === id)) return
    setLangState(id)
    try {
      localStorage.setItem('lc-lang', id)
    } catch {
      /* private mode: keep the session value */
    }
  }
  const value = useMemo(() => ({ lang, setLang, t: makeT(lang), c: makeC(lang) }), [lang])
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>
}

export default function App() {
  return (
    <LangProvider>
      <AppInner />
    </LangProvider>
  )
}
