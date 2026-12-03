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

export default function Support({ go }) {
  return (
    <div className="route-view">
      <section className="shell pt-4 md:pt-6">
        <div className="card-hero relative overflow-hidden px-5 py-7 md:px-9 md:py-9">
          <Chapter>Support us</Chapter>
          <h1 className="display mt-2 max-w-2xl text-[2rem] leading-tight md:text-[2.8rem]">
            Keep Let&rsquo;s Conserve free for everyone.
          </h1>
          <p className="mt-2 max-w-xl text-[0.9375rem] leading-relaxed text-ink-soft">
            No ads, no paywall, no selling your email. The app runs on support from people who want
            eco-action to be ordinary rather than exclusive.
          </p>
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
        <ul className="grid gap-2 text-[0.875rem] text-ink-soft sm:grid-cols-2">
          <li className="rounded-[14px] border-[1.5px] border-line bg-panel p-3">
            Share one lesson with a friend who is not on the app yet.
          </li>
          <li className="rounded-[14px] border-[1.5px] border-line bg-panel p-3">
            Send a correction. Facts here carry sources and should stay right.
          </li>
          <li className="rounded-[14px] border-[1.5px] border-line bg-panel p-3">
            Translate a page into a language you speak well.
          </li>
          <li className="rounded-[14px] border-[1.5px] border-line bg-panel p-3">
            Introduce us to a school, youth group or funder.
          </li>
        </ul>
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
