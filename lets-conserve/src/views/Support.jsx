import { Btn, Chapter, Ext } from '../components/ui.jsx'
import { Icon } from '../components/StickmanArt.jsx'
import { DONATE_URL } from '../data/content.js'

/* The crowdfunding page. Donations are collected on Crowdr, so this page makes
   the case and hands over to the campaign rather than pretending to take card
   details itself. */

const USES = [
  {
    title: 'Keeping it free',
    body: 'Hosting, the daily news feed and the email updates all cost money every month.',
    tone: '#1d5fa8',
  },
  {
    title: 'More languages',
    body: 'Translation and voice work so the app reads well beyond English.',
    tone: '#17603c',
  },
  {
    title: 'Offline and low-data',
    body: 'Making the lessons usable where a phone and a weak signal are all someone has.',
    tone: '#b8862f',
  },
  {
    title: 'Compensating contributors',
    body: 'Compensating writers, translators and illustrators for work they do for the app.',
    tone: '#b8452f',
  },
]

/* The three promises, as chips so the hero carries pictures instead of a
   fourth sentence of prose. */
const PROMISES = [
  { icon: 'sun', label: 'No ads', bg: '#fde7e2', edge: '#f0b9ad', ink: '#7a2b24' },
  { icon: 'globe', label: 'No paywall', bg: '#dbeafa', edge: '#a9cbee', ink: '#17456f' },
  { icon: 'atom', label: 'No email selling', bg: '#eae4fb', edge: '#c6b5ee', ink: '#432c7a' },
]

/* One pastel per card, so the four asks read as four separate objects rather
   than one grey list. Every ink clears WCAG AA on its own tint. */
const WAYS = [
  {
    text: 'Share one lesson with a friend who is not on the app yet.',
    icon: 'hand',
    bg: '#fde7e2',
    edge: '#f0b9ad',
    ink: '#7a2b24',
  },
  {
    text: 'Send a correction. Facts here carry sources and should stay right.',
    icon: 'atom',
    bg: '#dbeafa',
    edge: '#a9cbee',
    ink: '#17456f',
  },
  {
    text: 'Translate a page into a language you speak well.',
    icon: 'globe',
    bg: '#eae4fb',
    edge: '#c6b5ee',
    ink: '#432c7a',
  },
  {
    text: 'Introduce us to a school, youth group or funder.',
    icon: 'house',
    bg: '#fbeec6',
    edge: '#e3c47a',
    ink: '#6b4a12',
  },
]

function HeroDoodles() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      className="pointer-events-none absolute -right-6 -top-6 hidden h-40 w-40 opacity-70 sm:block md:h-48 md:w-48"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* a loose circle of days */}
      <circle cx="104" cy="100" r="62" stroke="#8fb562" strokeWidth="1.6" strokeDasharray="5 7" />
      {/* sun */}
      <circle cx="104" cy="42" r="12" stroke="#b8862f" strokeWidth="2" />
      <path d="M104 20v-7M104 71v7M82 42h-7M133 42h7M89 27l-5-5M124 62l5 5M119 27l5-5M84 62l-5 5" stroke="#b8862f" strokeWidth="1.8" />
      {/* leaf, right */}
      <path d="M150 100c12-4 22 2 24 14-12 5-22 0-24-14Z" stroke="#17603c" strokeWidth="2" />
      <path d="M152 108c6 1 11 3 16 6" stroke="#17603c" strokeWidth="1.5" />
      {/* droplet, left */}
      <path d="M58 92c8 9 12 14 12 20a12 12 0 0 1-24 0c0-6 4-11 12-20Z" stroke="#1d5fa8" strokeWidth="2" />
      {/* sprout, bottom */}
      <path d="M104 146v-18" stroke="#23654a" strokeWidth="2" />
      <path d="M104 134c-9 1-14-5-14-12 9-1 14 4 14 12ZM104 128c8 0 13-5 13-12-8-1-13 4-13 12Z" stroke="#7a5c0c" strokeWidth="1.8" />
      {/* two faint sparkles */}
      <path d="M56 46l0 10M51 51h10" stroke="#b8536f" strokeWidth="1.8" />
      <path d="M150 158l0 8M146 162h8" stroke="#1d5fa8" strokeWidth="1.8" />
    </svg>
  )
}

export default function Support({ go }) {
  return (
    <div className="route-view">
      <section className="shell pt-4 md:pt-6">
        <div
          className="relative overflow-hidden rounded-[22px] border-[2px] px-5 py-7 md:px-9 md:py-9"
          style={{
            borderColor: '#8fb562',
            background:
              'linear-gradient(135deg, #e7f6c2 0%, #dff2cf 38%, #ddf3e4 62%, #dbeafa 100%)',
          }}
        >
          <HeroDoodles />
          <div className="relative">
            <Chapter>Support us</Chapter>
            <h1 className="display mt-2 max-w-2xl text-[2rem] leading-tight md:text-[2.8rem]">
              <span style={{ color: '#10402a' }}>Keep Let&rsquo;s Conserve</span>{' '}
              <span style={{ color: '#1d5fa8' }}>free</span>{' '}
              <span style={{ color: '#7a2b24' }}>for everyone.</span>
            </h1>
            <p className="mt-2 max-w-xl text-[0.9375rem] leading-relaxed text-ink-soft">
              The app runs on support from people who want eco-action to be ordinary rather than
              exclusive.
            </p>

            <ul className="mt-3.5 flex flex-wrap gap-2">
              {PROMISES.map((p) => (
                <li
                  key={p.label}
                  className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] px-3 py-1.5 text-[0.8125rem] font-bold"
                  style={{ background: p.bg, borderColor: p.edge, color: p.ink }}
                >
                  <Icon name={p.icon} className="h-4 w-4" strokeWidth={2} />
                  {p.label}
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href={DONATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-warm-edge bg-warm px-5 py-2.5 text-sm font-bold text-warm-ink transition-colors hover:bg-warm-2"
              >
                <Icon name="arrow" className="h-4 w-4" strokeWidth={2.4} />
                Donate to the campaign
              </a>
              <a
                href="mailto:team-tariqlawal@proton.me"
                className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-leaf-edge bg-leaf px-5 py-2.5 text-sm font-bold text-green-deep transition-colors hover:bg-leaf-2"
              >
                Talk to us first
              </a>
            </div>
            <p className="mt-2.5 text-[0.75rem] font-semibold text-slate">
              Donations are handled by Crowdr, which opens in a new tab.
            </p>
          </div>
        </div>
      </section>

      <section className="shell mt-5 pb-7">
        <div className="mb-3 border-b-[1.5px] border-line pb-3">
          <Chapter>Where it goes</Chapter>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {USES.map((u) => (
            <div key={u.title} className="rounded-[18px] border-[2px] bg-white p-4" style={{ borderColor: u.tone }}>
              <h2 className="text-[1rem]" style={{ color: u.tone }}>{u.title}</h2>
              <p className="mt-1 text-[0.875rem] leading-snug text-ink-soft">{u.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell pb-7">
        <div className="rounded-[18px] border-[2px] border-[#5b3fa8] bg-[#f4f0ff] p-4">
          <h2 className="text-[1rem] text-[#432c7a]">What supporters unlock</h2>
          <p className="mt-1 text-[0.875rem] leading-snug text-ink-soft">
            Every supporter gets all nine journal colours, and a line in the credits if they want one.
            The colours stay locked in the journal until a donation is confirmed, which needs a payment
            check on our side.
          </p>
          <button
            type="button"
            onClick={() => go('quest')}
            className="mt-2.5 inline-flex items-center gap-1.5 text-[0.8125rem] font-bold text-green-deep underline decoration-2 underline-offset-4"
          >
            Open the journal
          </button>
        </div>
      </section>

      <section className="shell pb-7">
        <div className="mb-3 border-b-[1.5px] border-line pb-3">
          <Chapter>Other ways to help</Chapter>
        </div>
        <ul className="grid gap-2.5 text-[0.875rem] sm:grid-cols-2">
          {WAYS.map((w) => (
            <li
              key={w.text}
              className="flex items-start gap-2.5 rounded-[16px] border-[2px] p-3 leading-snug"
              style={{ background: w.bg, borderColor: w.edge, color: w.ink }}
            >
              <span
                className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/70"
                style={{ color: w.ink }}
              >
                <Icon name={w.icon} className="h-4 w-4" strokeWidth={2} />
              </span>
              <span className="font-semibold">{w.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell pb-7">
        <div className="rounded-[18px] border-[2px] border-[#5b3fa8] bg-[#eae4fb] p-4">
          <Chapter className="!text-[#5b3fa8]">Tell us what to fix</Chapter>
          <p className="mt-1.5 max-w-xl text-[0.875rem] leading-relaxed text-[#3b2870]">
            A broken page, a wrong fact, a language that reads badly. Two questions, and a person reads
            every answer.
          </p>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdJVaSxzIgQorXD924EEiFDmvdgn4j2e5OHPmKWb947XK-VJg/viewform"
            target="_blank"
            rel="noopener noreferrer"
            data-feedback-support
            className="mt-3 inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#5b3fa8] bg-[#c9ee9c] px-4 py-2 text-[0.8125rem] font-bold text-[#1c5238] transition-colors hover:bg-[#b6e57f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b3fa8]"
          >
            <Icon name="hand" className="h-4 w-4" strokeWidth={2} />
            Give us feedback
            <Icon name="external" className="h-3.5 w-3.5" strokeWidth={2.4} />
          </a>
        </div>
      </section>

      <section className="shell pb-10">
        <div className="flex flex-wrap items-center gap-2">
          <Btn variant="ghost" onClick={() => go('founder')}>
            Meet our founder
          </Btn>
          <Btn variant="ghost" onClick={() => go('home')}>
            Back home
          </Btn>
        </div>
      </section>
    </div>
  )
}
