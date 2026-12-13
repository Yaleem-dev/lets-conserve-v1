import { useEffect, useState } from 'react'
import { Btn, Chapter, Chip } from '../components/ui.jsx'
import { Icon, TopArt } from '../components/StickmanArt.jsx'
import { useT } from '../i18n.jsx'

/* Direct newsroom links, used both as a footer row and as the offline fallback. */
export const NEWSROOMS = [
  { name: 'Inside Climate News', url: 'https://insideclimatenews.org/' },
  { name: 'Carbon Brief', url: 'https://www.carbonbrief.org/' },
  { name: 'ScienceDaily', url: 'https://www.sciencedaily.com/news/earth_climate/' },
  { name: 'Phys.org', url: 'https://phys.org/earth-news/environment/' },
  { name: 'Nature Climate Change', url: 'https://www.nature.com/nclimate/' },
]

/* A cover image is never blank: if the outlet has no og:image we draw a
   small chalk scene from the headline so the card still reads as a story. */
const COVER_TONES = [
  { sky: '#dceafa', hill: '#5aa86a', sun: '#f2a63c', water: '#4f93cf' },
  { sky: '#fbecc4', hill: '#2f7d46', sun: '#d9531e', water: '#3f7fae' },
  { sky: '#fbe2e2', hill: '#8fbf5f', sun: '#e5b842', water: '#b8452f' },
  { sky: '#d8f1ea', hill: '#1d5fa8', sun: '#f2a63c', water: '#2e8b7a' },
  { sky: '#ece4fb', hill: '#5b3fa8', sun: '#e5b842', water: '#7ba7d6' },
]

function NewsCover({ seed = '' }) {
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 100000
  const tone = COVER_TONES[h % COVER_TONES.length]
  const peaks = 1 + (h % 3)
  return (
    <svg viewBox="0 0 320 160" className="h-40 w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="320" height="160" fill={tone.sky} />
      <circle cx={250 - (h % 40)} cy={38 + (h % 12)} r="16" fill={tone.sun} opacity="0.9" />
      {Array.from({ length: peaks }).map((_, i) => (
        <path
          key={i}
          d={`M${-20 + i * 100} 160 L${40 + i * 100} ${70 - (i % 2) * 18} L${120 + i * 100} 160 Z`}
          fill={tone.hill}
          opacity={0.28 + i * 0.16}
        />
      ))}
      <path d="M0 132q40-16 80 0t80 0 80 0 80 0v28H0Z" fill={tone.water} opacity="0.55" />
      <g stroke={tone.hill} strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M48 122V96m0 8c-10-2-16-9-16-18 10 0 16 6 16 14m0-6c8-2 13-8 13-16-9 1-13 6-13 13" />
      </g>
    </svg>
  )
}

/* The list turns over on the reader's own calendar day: the request carries the
   local date as a cache key, and the stories are rotated by that date so the
   lead card is different tomorrow without anyone touching a timer. */
function dayStamp() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function rotateForDay(items, stamp) {
  if (!Array.isArray(items) || items.length < 2) return Array.isArray(items) ? items : []
  let h = 0
  for (let i = 0; i < stamp.length; i += 1) h = (h * 31 + stamp.charCodeAt(i)) % 100003
  const cut = h % items.length
  return [...items.slice(cut), ...items.slice(0, cut)]
}

function when(iso, lang) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  try {
    return new Intl.DateTimeFormat(lang || 'en', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(d)
  } catch {
    return d.toISOString().slice(0, 10)
  }
}

export function NewsTeaser({ go }) {
  const t = useT()
  return (
    <section className="shell mt-4">
      <button
        type="button"
        onClick={() => go('news')}
        className="flex w-full flex-wrap items-center justify-between gap-4 rounded-[20px] border-[1.5px] border-line bg-sky-tint p-5 text-left"
      >
        <div className="min-w-0 flex-1">
          <Chip tone="soft">{t('news.tag')}</Chip>
          <h2 className="mt-2 text-xl">{t('news.title')}</h2>
          <p className="mt-1 max-w-lg text-sm text-ink-soft">{t('news.teaser')}</p>
          <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-green-deep underline underline-offset-4">
            {t('news.open')}
            <Icon name="arrow" className="h-4 w-4" />
          </span>
        </div>
        <svg width="120" height="86" viewBox="0 0 120 86" fill="none" aria-hidden="true" className="h-20 w-28 shrink-0" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 16h58v52H18z" stroke="#1d6fa8" strokeWidth="2" />
          <path d="M76 30h20v38H76z" stroke="#1d6fa8" strokeWidth="2" />
          <path d="M26 26h20v14H26z" stroke="#d9711f" strokeWidth="2" />
          <path d="M52 26h16M52 34h16M26 48h42M26 56h34M26 62h24" stroke="#0f8a8a" strokeWidth="1.7" />
          <path d="M84 38h6M84 46h6M84 54h6" stroke="#1f7a4d" strokeWidth="1.7" />
          <circle cx="98" cy="16" r="7" stroke="#c9a227" strokeWidth="2" />
        </svg>
      </button>
    </section>
  )
}

export default function News({ go }) {
  const t = useT()
  const [items, setItems] = useState([])
  const [updated, setUpdated] = useState('')
  const [state, setState] = useState('loading')
  const [broken, setBroken] = useState(() => new Set())
  const lang = typeof document !== 'undefined' ? document.documentElement.lang : 'en'

  useEffect(() => {
    let live = true
    const stamp = dayStamp()
    fetch(`/news.json?day=${stamp}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('http'))))
      .then((data) => {
        if (!live) return
        setItems(rotateForDay(Array.isArray(data.items) ? data.items : [], stamp).slice(0, 5))
        setUpdated(data.updated || '')
        setState(Array.isArray(data.items) && data.items.length ? 'ready' : 'empty')
      })
      .catch(() => live && setState('error'))
    return () => {
      live = false
    }
  }, [])

  return (
    <div className="route-view">
      <section className="shell pt-4 md:pt-6">
        <div className="overflow-hidden rounded-[22px] border-[1.5px] border-line">
          <TopArt variant="explore" />
        </div>
      </section>

      <section className="shell mt-4">
        <Btn variant="ghost" onClick={() => go('home')} className="!px-3 !py-2 !text-xs">
          {t('elnino.back')}
        </Btn>
        <Chapter>{t('news.tag')}</Chapter>
        <h1 className="display mt-2 max-w-xl text-[2rem] md:text-[2.6rem]">
          <span className="doodle-underline">{t('news.title')}</span>
        </h1>
        <p className="mt-2 max-w-xl text-[0.9375rem] text-ink-soft">{t('news.lede')}</p>
        {updated && (
          <p className="mt-1 text-[0.75rem] font-semibold text-slate">
            {t('news.updated')} {when(updated, lang)}
          </p>
        )}
      </section>

      <section className="shell mt-4 pb-7">
        {state === 'loading' && <p className="text-sm text-slate">{t('news.loading')}</p>}
        {state !== 'loading' && items.length === 0 && (
          <p className="rounded-[18px] border-[1.5px] border-line bg-butter p-4 text-sm text-warm-ink">{t('news.error')}</p>
        )}
        {items.length > 0 && (
          <p className="mb-2 text-[0.75rem] font-semibold text-slate">{t('ai.feedNote')}</p>
        )}
        <div className="grid gap-3 md:grid-cols-2">
          {items.map((n) => (
            <a
              key={n.link}
              href={n.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-[18px] border-[1.5px] border-line bg-panel"
            >
              {n.image && !broken.has(n.link) ? (
                <img
                  src={n.image}
                  alt=""
                  aria-hidden="true"
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setBroken((prev) => new Set(prev).add(n.link))}
                  className="h-40 w-full object-cover"
                />
              ) : (
                <NewsCover seed={n.title || n.source} />
              )}
              <div className="flex flex-1 flex-col p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[0.625rem] font-bold uppercase tracking-[0.08em] text-slate">{n.source}</span>
                  <span className="shrink-0 text-[0.625rem] tabular-nums text-slate">{when(n.date, lang)}</span>
                </div>
                {/* Publisher copy: keep its own language and let the browser
                    pick the right font and direction for it. */}
                <h2 lang="en" dir="auto" className="mt-1 text-[1rem] leading-snug">{n.title}</h2>
                {n.summary && (
                  <p lang="en" dir="auto" className="mt-1 line-clamp-3 text-[0.8125rem] leading-snug text-ink-soft">
                    {n.summary}
                  </p>
                )}
                <span className="mt-auto pt-2 inline-flex items-center gap-1.5 text-[0.75rem] font-bold text-green-deep">
                  {t('news.read')} {n.source}
                  <Icon name="external" className="h-3 w-3" strokeWidth={2.4} />
                </span>
                {n.image && !broken.has(n.link) && n.credit && (
                  <span className="mt-1 text-[0.625rem] text-slate">{n.credit}</span>
                )}
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="shell mt-5 pb-7">
        <a
          href="/ai-environment"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
            e.preventDefault()
            go('ai-environment')
          }}
          className="flex flex-col gap-3 rounded-[18px] border-[2px] border-[#17603c] bg-[#eef9dc] p-4 transition-colors hover:bg-[#e3f6c6] sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="min-w-0">
            <h2 className="text-[1.0625rem] leading-snug">{t('ai.teaserTitle')}</h2>
            <p className="mt-1 max-w-lg text-[0.8125rem] leading-snug text-ink-soft">{t('ai.teaserBody')}</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-[1.5px] border-[#17603c] bg-white px-3.5 py-2 text-[0.8125rem] font-bold text-green-deep">
            {t('ai.open')}
            <Icon name="arrow" className="h-3.5 w-3.5" strokeWidth={2.4} />
          </span>
        </a>
      </section>

      <section className="shell pb-10">
        <Chapter>{t('news.links')}</Chapter>
        <ul className="mt-2 flex flex-wrap gap-2">
          {NEWSROOMS.map((s) => (
            <li key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-panel px-3 py-1.5 text-[0.8125rem] font-bold text-green-deep"
              >
                {s.name}
                <Icon name="external" className="h-3 w-3" strokeWidth={2.4} />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
