import { useMemo, useState } from 'react'
import { useT } from '../i18n.jsx'
import { Art, Doodle, Icon, CartoonTools, TopArt } from '../components/StickmanArt.jsx'
import { Btn, Chapter, Chip, Pill, Ext, LangNotice } from '../components/ui.jsx'
import { resources, exploreCategories } from '../data/content.js'

const TOOL_TONE = {
  Data: { bg: '#1d5fa8', ink: '#dbeafa' },
  Calculators: { bg: '#f2a63c', ink: '#3f2202' },
  Learning: { bg: '#5b3fa8', ink: '#eae4fb' },
  News: { bg: '#b8452f', ink: '#fbe2e2' },
  Documentaries: { bg: '#7a2b24', ink: '#fbe2e2' },
  Other: { bg: '#2e8b7a', ink: '#d9f2ea' },
}
const toneFor = (c) => TOOL_TONE[c] || { bg: '#2f7d4f', ink: '#ddf3e4' }

/* A small drawn mark per category, so a card says what it is before you read
   the label. Each icon takes the colour of its own category. */
function ToolIcon({ name, className = 'h-4 w-4' }) {
  const shared = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }
  if (name === 'Calculators') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...shared}>
        <rect x="5" y="3" width="14" height="18" rx="2.4" />
        <rect x="8" y="6" width="8" height="3.6" rx="1" />
        <path d="M8.6 13.2h1.2M11.4 13.2h1.2M14.2 13.2h1.2M8.6 16.4h1.2M11.4 16.4h1.2M14.2 16.4h1.2" />
      </svg>
    )
  }
  if (name === 'Learning') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...shared}>
        <path d="M4 5.6c3.4-1.2 5.6-.6 8 1.2 2.4-1.8 4.6-2.4 8-1.2v12.4c-3.2-1.1-5.6-.4-8 1.3-2.4-1.7-4.8-2.4-8-1.3Z" />
        <path d="M12 6.8v12.5" />
      </svg>
    )
  }
  if (name === 'News') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...shared}>
        <path d="M4 6h12v13H5.6A1.6 1.6 0 0 1 4 17.4Z" />
        <path d="M16 9h3.4A1.6 1.6 0 0 1 21 10.6v7A1.4 1.4 0 0 1 19.6 19H16" />
        <path d="M7 9.4h6M7 12.4h6M7 15.4h4" />
      </svg>
    )
  }
  if (name === 'Documentaries') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...shared}>
        <rect x="3" y="6.4" width="18" height="12.6" rx="2.2" />
        <path d="M7.4 6.4 9.6 3.4M12 6.4l2.2-3M16.6 6.4l2.2-3" />
        <path d="M10.2 10.4v4.6l3.8-2.3Z" />
      </svg>
    )
  }
  if (name === 'Other') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...shared}>
        <circle cx="12" cy="12" r="8.4" />
        <path d="M15.6 8.4 13.4 13.4 8.4 15.6 10.6 10.6Z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...shared}>
      <path d="M4 20V9M9 20V13M14 20V6M19 20v-9" />
      <path d="M3 20h18" />
    </svg>
  )
}
const catOf = (r) => r.category || 'Data'

/* A documentary card shows its own poster; tapping it swaps in that film's
   official trailer in the same box. The button's accessible name is the film
   title, so no extra wording needs translating. */
function DocPoster({ r }) {
  const [play, setPlay] = useState(false)
  if (play) {
    return (
      <div className="relative mb-2.5 aspect-video overflow-hidden rounded-xl border-[1.5px] border-line bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${r.video}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={r.name}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    )
  }
  return (
    <button
      type="button"
      onClick={() => setPlay(true)}
      aria-label={r.name}
      className="group relative mb-2.5 block w-full overflow-hidden rounded-xl border-[1.5px] border-line"
    >
      <img
        src={r.poster}
        alt=""
        aria-hidden="true"
        width="1280"
        height="720"
        className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
      <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-ink/20">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border-[2px] border-white/85 bg-ink/70">
          <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4 fill-white">
            <path d="M8 5v14l11-7Z" />
          </svg>
        </span>
      </span>
    </button>
  )
}

export default function Explore({ go }) {
  const t = useT()
    const [cat, setCat] = useState('All')
  const list = useMemo(() => (cat === 'All' ? resources : resources.filter((r) => r.category === cat)), [cat])

  return (
    <div className="route-view">
      <section className="shell pt-4 md:pt-6">
        <div className="overflow-hidden rounded-[22px] border-[1.5px] border-line">
          <TopArt variant="explore" />
        </div>
      </section>

      <section className="shell mt-4">
        <Chapter>{t('explore.chapter')}</Chapter>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <h1 className="display max-w-xl text-[2.1rem] md:text-[2.7rem]">
            <span className="doodle-underline">{t('explore.title')}</span>
          </h1>
          <Art name="explore" variant="stick" className="h-20" />
        </div>
      </section>

      <section className="shell mt-5 pb-7">
        <div className="mb-3 border-b-[1.5px] border-line pb-3">
          <Chapter>{t('explore.curated')}</Chapter>
        </div>
        <div className="mb-3.5 flex flex-wrap gap-2">
          {exploreCategories.map((c) => (
            <Pill key={c} active={cat === c} onClick={() => setCat(c)}>
              {c}
            </Pill>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((r, n) => (
            <article key={r.id} className={`rounded-[18px] border-[1.5px] border-line p-4 ${['bg-mint-tint', 'bg-sky-tint', 'bg-blush', 'bg-lilac'][n % 4]}`}>
              {r.poster && <DocPoster r={r} />}
              <div className="flex items-center justify-between gap-2">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-[1.5px]"
                  style={{
                    color: toneFor(catOf(r)).bg,
                    borderColor: `${toneFor(catOf(r)).bg}66`,
                    background: `${toneFor(catOf(r)).bg}14`,
                  }}
                >
                  <ToolIcon name={catOf(r)} />
                </span>
                <span className="text-[0.625rem] font-bold uppercase tracking-[0.08em] text-slate">{catOf(r)}</span>
              </div>
              <div className="mt-2.5 flex items-start justify-between gap-2">
                <h3 className="text-[0.9375rem] leading-tight">{r.name}</h3>
                </div>
              <p className="mt-0.5 text-[0.8125rem] text-slate">{r.why}</p>
              <div className="mt-2.5 border-t border-line/70 pt-2">
                <Ext href={r.url} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="shell pb-10">
        <div className="card-chalk overflow-hidden p-5 sm:p-6">
          {/* One row, a capped measure on the words and a framed stage for the
              drawing, so a wide screen shows a balanced pair instead of a
              paragraph on the left and a cluster stranded on the right. */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
            <div className="min-w-0 sm:max-w-[27rem]">
              <Chapter tone="dark">{t('explore.whyFew')}</Chapter>
              <h3 className="mt-1.5 text-xl text-paper">{t('explore.shortList')}</h3>
              <Btn variant="leaf" className="mt-3" onClick={() => go('quest')}>
                {t('explore.turnOne')}
                <Icon name="arrow" className="h-4 w-4" />
              </Btn>
            </div>
            {/* the plate takes whatever width is left, so the drawing sits
                beside the words instead of leaving a dead stretch between them */}
            <div className="h-[9rem] w-full rounded-[16px] border border-paper/15 bg-paper/[0.06] px-2 py-1.5 sm:min-w-0 sm:flex-1 md:h-[10rem]">
              <CartoonTools className="h-full w-full" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
