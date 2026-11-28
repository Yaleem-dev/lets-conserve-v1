import { useState } from 'react'
import { Btn, Chapter } from './ui.jsx'
import { Icon } from './StickmanArt.jsx'
import { useT } from '../i18n.jsx'

const MAIL = 'team-tariqlawal@proton.me'
const VALID = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function SaveProgress({ compact = false }) {
  const t = useT()
  const [email, setEmail] = useState(() => localStorage.getItem('lc-email') || '')
  const [consent, setConsent] = useState(false)
  const [state, setState] = useState('idle')

  const fallbackHref = `mailto:${MAIL}?subject=${encodeURIComponent("Save my Let's Conserve progress")}&body=${encodeURIComponent(`Please keep me on the update list: ${email}`)}`

  const submit = async (event) => {
    event.preventDefault()
    if (!VALID.test(email.trim()) || !consent) return
    setState('sending')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), consent: true, source: 'lets-conserve' }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) throw new Error(data.error || 'failed')
      localStorage.setItem('lc-email', email.trim())
      setState('done')
    } catch {
      setState('fallback')
    }
  }

  return (
    <section className={compact ? '' : 'shell pb-10'} aria-labelledby="save-progress-title">
      <div className="card flex flex-col gap-3 p-5">
        <div>
          <Chapter>{t('save.kicker')}</Chapter>
          <h2 id="save-progress-title" className="mt-1 text-xl">
            {t('save.title')}
          </h2>
          <p className="mt-1 max-w-lg text-[0.875rem] leading-snug text-ink-soft">{t('save.lede')}</p>
        </div>

        {state === 'done' ? (
          <p className="flex items-start gap-2 rounded-xl bg-leaf-3 px-3 py-2.5 text-[0.875rem] font-semibold text-green-deep">
            <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={3} />
            {t('save.done')}
          </p>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-2.5">
            <label className="sr-only" htmlFor="save-email">
              {t('save.placeholder')}
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="save-email"
                type="email"
                inputMode="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('save.placeholder')}
                className="min-w-0 flex-1 rounded-xl border-[1.5px] border-line bg-paper px-3 py-2.5 text-[0.9375rem] text-ink outline-none focus:border-leaf-edge"
              />
              <Btn type="submit" disabled={!consent || state === 'sending'} className="!py-2.5 disabled:opacity-50">
                {state === 'sending' ? t('save.sending') : t('save.button')}
              </Btn>
            </div>
            <label className="flex items-start gap-2 text-[0.75rem] leading-snug text-slate">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#2f7d46]"
              />
              <span>{t('save.consent')}</span>
            </label>
            {state === 'fallback' && (
              <p className="rounded-xl bg-butter px-3 py-2 text-[0.8125rem] text-warm-ink">
                {t('save.fail')}{' '}
                <a
                  className="font-bold underline underline-offset-4"
                  href={fallbackHref}
                >
                  {t('save.fallback')}
                </a>
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  )
}
