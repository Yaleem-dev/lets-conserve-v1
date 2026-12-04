import { useEffect, useState } from 'react'
import { Btn, Chapter } from './ui.jsx'
import { Icon } from './StickmanArt.jsx'
import { useT } from '../i18n.jsx'

/* ============================================================================
   WHERE TO PASTE YOUR GOOGLE SHEET URL
   ----------------------------------------------------------------------------
   Make a Sheet, then Extensions > Apps Script, paste a doPost that appends a
   row, and Deploy > New deployment > Web app (Execute as: me, Who has access:
   Anyone). Copy the /exec URL and put it here, either in a .env file as

       VITE_RECOMMEND_SHEET_URL=https://script.google.com/macros/s/XXXX/exec

   or as the fallback string below. Nothing is sent anywhere until it is set:
   the form then keeps suggestions in this browser and says so.
   ========================================================================== */
const RECOMMEND_ENDPOINT = import.meta.env.VITE_RECOMMEND_SHEET_URL || ''
const DRAFT_KEY = 'lc:recommend:v1'

/* The value is what reaches the spreadsheet, so it stays in English. Only the
   label the visitor reads is translated. Country names are proper nouns and
   stay as they are. */
const PLACES = [
  'United States', 'United Kingdom', 'South Africa', 'Nigeria', 'India', 'Canada',
  'Australia', 'Kenya', 'Mexico', 'Brazil', 'Global', 'Other',
]
const TOPICS = ['Climate', 'Nature', 'Ocean', 'Forests', 'Waste', 'Energy', 'Transport', 'Water', 'Education', 'Community']
const TOPIC_KEY = {
  Climate: 'topic.climate', Nature: 'topic.nature', Ocean: 'topic.ocean', Forests: 'topic.forests',
  Waste: 'topic.waste', Energy: 'topic.energy', Transport: 'topic.transport', Water: 'topic.water',
  Education: 'topic.education', Community: 'topic.community',
}
const placeLabel = (p, t) => (p === 'Global' ? t('place.global') : p === 'Other' ? t('place.other') : p)

const EMPTY = { name: '', url: '', place: 'Nigeria', topic: 'Climate', note: '', contact: '' }

export default function RecommendOrg() {
  const t = useT()
  const [form, setForm] = useState(EMPTY)
  const [state, setState] = useState('idle')
  const [saved, setSaved] = useState([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY)
      if (raw) setSaved(JSON.parse(raw) || [])
    } catch {
      /* storage unavailable */
    }
  }, [])

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const ready = form.name.trim().length > 1 && /^https?:\/\/.+\..+/.test(form.url.trim())

  const submit = async (e) => {
    e.preventDefault()
    if (!ready || state === 'sending') return
    setState('sending')
    const row = { ...form, sent: new Date().toLocaleString() }

    /* keep a local copy first, so a submission is never lost */
    try {
      const next = [row, ...saved].slice(0, 40)
      localStorage.setItem(DRAFT_KEY, JSON.stringify(next))
      setSaved(next)
    } catch {
      /* storage unavailable */
    }

    if (!RECOMMEND_ENDPOINT) {
      setState('local')
      setForm(EMPTY)
      return
    }

    try {
      await fetch(RECOMMEND_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          org: row.name,
          url: row.url,
          place: row.place,
          topic: row.topic,
          note: row.note,
          contact: row.contact,
          timestamp: row.sent,
          source: 'lets-conserve-recommend',
        }),
      })
      setState('done')
      setForm(EMPTY)
    } catch {
      setState('error')
    }
  }

  const field =
    'w-full rounded-[12px] border-[1.5px] border-line bg-white px-3 py-2 text-[0.9375rem] placeholder:text-slate/60 focus:border-leaf-2 focus:outline-none'

  return (
    <section className="shell mt-5 pb-9">
      <div className="mb-3 border-b-[1.5px] border-line pb-3">
        <Chapter>{t('rec.kicker')}</Chapter>
        <h2 className="mt-1 text-xl">{t('rec.title')}</h2>
        <p className="mt-1 max-w-xl text-[0.8125rem] leading-relaxed text-slate">{t('rec.lede')}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-[1.15fr_0.85fr] md:items-start">
        <form onSubmit={submit} className="card p-4 md:p-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-[0.75rem] font-bold uppercase tracking-wide text-slate">{t('rec.name')}</span>
              <input className={field} value={form.name} onChange={set('name')} placeholder={t('rec.namePh')} required />
            </label>
            <label className="block">
              <span className="mb-1 block text-[0.75rem] font-bold uppercase tracking-wide text-slate">{t('rec.website')}</span>
              <input className={field} value={form.url} onChange={set('url')} placeholder="https://" inputMode="url" required />
            </label>
            <label className="block">
              <span className="mb-1 block text-[0.75rem] font-bold uppercase tracking-wide text-slate">{t('rec.place')}</span>
              <select className={field} value={form.place} onChange={set('place')}>
                {PLACES.map((p) => <option key={p} value={p}>{placeLabel(p, t)}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-[0.75rem] font-bold uppercase tracking-wide text-slate">{t('rec.topic')}</span>
              <select className={field} value={form.topic} onChange={set('topic')}>
                {TOPICS.map((p) => <option key={p} value={p}>{t(TOPIC_KEY[p])}</option>)}
              </select>
            </label>
          </div>

          <label className="mt-3 block">
            <span className="mb-1 block text-[0.75rem] font-bold uppercase tracking-wide text-slate">{t('rec.note')}</span>
            <textarea className={`${field} min-h-[84px] resize-y`} value={form.note} onChange={set('note')} placeholder={t('rec.notePh')} />
          </label>

          <label className="mt-3 block">
            <span className="mb-1 block text-[0.75rem] font-bold uppercase tracking-wide text-slate">
              {t('rec.email')} <span className="font-normal normal-case text-slate">{t('rec.emailOpt')}</span>
            </span>
            <input className={field} value={form.contact} onChange={set('contact')} placeholder={t('rec.emailPh')} inputMode="email" />
          </label>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Btn type="submit" disabled={!ready || state === 'sending'} className={!ready ? 'opacity-55' : ''}>
              {state === 'sending' ? t('rec.sending') : t('rec.send')}
              <Icon name="arrow" className="h-4 w-4" />
            </Btn>
            <span className="text-[0.75rem] text-slate">{t('rec.required')}</span>
          </div>

          {state === 'done' && (
            <p role="status" className="mt-3 rounded-[12px] border-[1.5px] border-[#17603c] bg-[#eef9dc] p-3 text-[0.8125rem] font-semibold text-[#1c4a2b]">
              {t('rec.ok')}
            </p>
          )}
          {state === 'local' && (
            <p role="status" className="mt-3 rounded-[12px] border-[1.5px] border-[#b8862f] bg-[#fdf1c6] p-3 text-[0.8125rem] font-semibold text-[#5a4409]">
              {t('rec.local')}
            </p>
          )}
          {state === 'error' && (
            <p role="status" className="mt-3 rounded-[12px] border-[1.5px] border-[#b8452f] bg-[#fde7e2] p-3 text-[0.8125rem] font-semibold text-[#7a2b24]">
              {t('rec.error')}
            </p>
          )}
        </form>

        <aside className="space-y-3">
          <div className="rounded-[16px] border-[1.5px] border-line bg-lilac p-4">
            <h3 className="text-[0.875rem] font-bold text-[#3b2870]">{t('rec.next')}</h3>
            <ol className="mt-2 space-y-1.5 text-[0.8125rem] leading-snug text-[#3b2870]">
              <li>1. {t('rec.step1')}</li>
              <li>2. {t('rec.step2')}</li>
              <li>3. {t('rec.step3')}</li>
            </ol>
          </div>

          {saved.length > 0 && (
            <div className="rounded-[16px] border-[1.5px] border-line bg-white p-4">
              <h3 className="text-[0.875rem] font-bold">{t('rec.mine')}</h3>
              <ul className="mt-1.5 space-y-1 text-[0.75rem] text-slate">
                {saved.slice(0, 5).map((s, i) => (
                  <li key={`${s.name}-${i}`} className="truncate">· {s.name} — {s.topic}, {s.place}</li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </section>
  )
}
