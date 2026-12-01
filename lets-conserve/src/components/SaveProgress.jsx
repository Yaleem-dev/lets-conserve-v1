import { useEffect, useState } from 'react'
import emailjs from '@emailjs/browser'
import { Btn, Chapter } from './ui.jsx'
import { Icon } from './StickmanArt.jsx'
import { useT } from '../i18n.jsx'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_dqkhq4h'
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_4yhrb2k'
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'b0xqMbo2BicQvXDBG'
/* Google Apps Script web app that appends every sign-up to the owner's
   Sheet, so the list can be viewed and exported without an inbox. */
const SHEETS_ID = 'AKfycbxXWOEGLZyaAou4pn0Op9oaBabhCJW-aK8loNHI38Rz1bOocdGuJDdd3CmBvIr0ZSxRhQ'
const SHEETS_WEBHOOK =
  import.meta.env.VITE_SHEETS_WEBHOOK ||
  `https://script.google.com/macros/s/${SHEETS_ID}/exec`
const SAVED_KEY = 'lc_saved_email'
const VALID = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function SaveProgress({ compact = false }) {
  const t = useT()
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [state, setState] = useState('idle')

  /* Someone who already joined sees the confirmation, not the form again. */
  useEffect(() => {
    try {
      const saved = localStorage.getItem(SAVED_KEY)
      if (saved) {
        setEmail(saved)
        setState('done')
      }
    } catch {
      /* storage unavailable · the form still works this session */
    }
  }, [])

  const submit = async (event) => {
    event.preventDefault()
    const address = email.trim()
    if (!VALID.test(address) || !consent || state === 'sending') return
    setState('sending')
    try {
      if (SHEETS_WEBHOOK) {
        /* Fire and forget: the Sheet is the tracking copy, EmailJS is the
           notification. A Sheet hiccup must not block the confirmation. */
        fetch(SHEETS_WEBHOOK, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          /* Both key names are sent: the Sheet script may look for either
             `email` or `user_email`, and older deployments only read one. */
          body: JSON.stringify({
            email: address,
            user_email: address,
            timestamp: new Date().toLocaleString(),
            source: 'lets-conserve',
          }),
        }).catch(() => {})
      }
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        { user_email: address, timestamp: new Date().toLocaleString() },
        { publicKey: PUBLIC_KEY },
      )
      try {
        localStorage.setItem(SAVED_KEY, address)
      } catch {
        /* storage unavailable */
      }
      setState('done')
    } catch {
      setState('error')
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
            <span>{t('save.done')}</span>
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
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (state === 'error') setState('idle')
                }}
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
            {state === 'error' && (
              <p role="alert" className="rounded-xl bg-butter px-3 py-2 text-[0.8125rem] font-semibold text-warm-ink">
                {t('save.error')}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  )
}
