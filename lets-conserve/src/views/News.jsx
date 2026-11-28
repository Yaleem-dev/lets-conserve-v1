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
  const lang = typeof document !== 'undefined' ? document.documentElement.lang : 'en'

  useEffect(() => {
    let live = true
    fetch('/news.json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('http'))))
      .then((data) => {
        if (!live) return
        setItems(Array.isArray(data.items) ? data.items.slice(0, 5) : [])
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
        <div className="grid gap-3 md:grid-cols-2">
          {items.map((n) => (
            <a
              key={n.link}
              href={n.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-[18px] border-[1.5px] border-line bg-panel"
            >
              {n.image ? (
                <img
                  src={n.image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="h-40 w-full object-cover"
                />
              ) : (
                <div className="flex h-40 w-full items-center justify-center bg-sky-tint">
                  <span className="text-2xl font-bold text-green-deep">{n.source.slice(0, 2).toUpperCase()}</span>
                </div>
              )}
              <div className="flex flex-1 flex-col p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[0.625rem] font-bold uppercase tracking-[0.08em] text-slate">{n.source}</span>
                  <span className="shrink-0 text-[0.625rem] tabular-nums text-slate">{when(n.date, lang)}</span>
                </div>
                <h2 className="mt-1 text-[1rem] leading-snug">{n.title}</h2>
                {n.summary && <p className="mt-1 line-clamp-3 text-[0.8125rem] leading-snug text-ink-soft">{n.summary}</p>}
                <span className="mt-auto pt-2 inline-flex items-center gap-1.5 text-[0.75rem] font-bold text-green-deep">
                  {t('news.read')} {n.source}
                  <Icon name="external" className="h-3 w-3" strokeWidth={2.4} />
                </span>
                {n.image && n.credit && <span className="mt-1 text-[0.625rem] text-slate">{n.credit}</span>}
              </div>
            </a>
          ))}
        </div>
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
