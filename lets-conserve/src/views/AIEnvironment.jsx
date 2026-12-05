import { useState } from 'react'
import { Btn, Chapter, Chip, Ext } from '../components/ui.jsx'
import { Icon, TopArt } from '../components/StickmanArt.jsx'
import { useT } from '../i18n.jsx'
import { AI_COSTS, AI_FACTS, AI_GAINS, AI_LINKS, AI_STEPS, AI_VIDEO } from '../data/aiEnvironment.js'

/* Two-tone by design: costs in clay red, gains in green, so a reader can tell
   which column a sentence belongs to before reading it. */
function Column({ heading, tone, items }) {
  return (
    <div className="min-w-0">
      <div className="mb-3 flex items-center gap-2 border-b-[1.5px] pb-2" style={{ borderColor: tone.edge }}>
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: tone.edge }} />
        <h2 className="text-lg">{heading}</h2>
      </div>
      <ul className="space-y-2.5">
        {items.map((i) => (
          <li key={i.title} className="rounded-[14px] border-[1.5px] p-3.5" style={{ background: tone.bg, borderColor: tone.edge }}>
            <h3 className="text-[0.9375rem] leading-snug" style={{ color: tone.ink }}>{i.title}</h3>
            <p className="mt-1 text-[0.8125rem] leading-snug" style={{ color: tone.ink, opacity: 0.86 }}>{i.body}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* Home-page entry point. Same shape as the El Nino and News teasers, given its
   own lilac accent so the three read as three different places to go. */
export function AITeaser({ go }) {
  return (
    <section className="shell mt-4" aria-labelledby="ai-teaser-title" data-ai-teaser>
      <button
        type="button"
        onClick={() => go('ai-environment')}
        className="ai-teaser flex w-full flex-wrap items-center justify-between gap-4 rounded-[20px] border-[1.5px] border-[#5b3fa8] bg-[#eae4fb] p-5 text-left text-[#3b2870] transition-colors hover:bg-[#e2d9f8]"
      >
        <div className="min-w-0 flex-1">
          <span className="inline-block rounded-full border-[1.5px] border-[#5b3fa8] bg-white px-3 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.06em] text-[#432c7a]">
            Also under Daily News
          </span>
          <h2 id="ai-teaser-title" className="mt-2 text-xl">AI and the environment</h2>
          <p className="mt-1 max-w-lg text-sm">
            What training and running a model costs in electricity and water, what it gives back, and
            ten ways to use it without making things worse.
          </p>
          <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold underline underline-offset-4">
            Open
            <Icon name="arrow" className="h-4 w-4" />
          </span>
        </div>
        <svg
          width="128" height="92" viewBox="0 0 128 92" fill="none" aria-hidden="true"
          className="h-20 w-28 shrink-0" strokeLinecap="round" strokeLinejoin="round"
        >
          {/* a chip with a leaf growing out of it */}
          <rect x="10" y="24" width="52" height="44" rx="6" stroke="#5b3fa8" strokeWidth="2" />
          <rect x="22" y="36" width="28" height="20" rx="3" stroke="#8a63c9" strokeWidth="1.8" />
          <path d="M10 36H2M10 46H2M10 56H2M62 36h8M62 46h8M62 56h8" stroke="#5b3fa8" strokeWidth="1.8" />
          <path d="M84 46v-8" stroke="#1f7a4d" strokeWidth="2" />
          <path d="M84 38c-9 1-14-4-14-11 9-1 14 4 14 11ZM84 33c8-1 12-6 12-13-8 0-12 5-12 13Z" stroke="#2c7a4b" strokeWidth="1.8" />
          <path d="M76 62c8 6 18 6 26 0" stroke="#1d5fa8" strokeWidth="1.8" strokeDasharray="4 5" />
          <circle cx="112" cy="26" r="6" stroke="#b8862f" strokeWidth="2" />
          <path d="M112 15v-4M112 41v4M101 26h-4M123 26h4" stroke="#b8862f" strokeWidth="1.8" />
          <path d="M100 70q6-5 12 0t12 0" stroke="#7a2b24" strokeWidth="1.8" />
        </svg>
      </button>
    </section>
  )
}

export default function AIEnvironment({ go }) {
  const t = useT()
  const [step, setStep] = useState(0)
  const done = new Set()
  const total = AI_STEPS.length

  return (
    <div className="route-view">
      <section className="shell pt-4 md:pt-6">
        <div className="overflow-hidden rounded-[22px] border-[1.5px] border-line">
          <TopArt variant="explore" />
        </div>
      </section>

      <section className="shell mt-4">
        <Btn variant="ghost" onClick={() => go('news')} className="!px-3 !py-2 !text-xs">
          <Icon name="chevron" className="h-3.5 w-3.5" />
          Daily News
        </Btn>
        <Chapter>Under Daily News</Chapter>
        <h1 className="display mt-2 max-w-2xl text-[2rem] md:text-[2.6rem]">
          <span className="doodle-underline">AI and the environment.</span>
        </h1>
        <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-soft">
          The same technology that helps forecast a storm also drinks from a river to do it. Here is
          both sides, with the numbers attached, and a short guide to using it without making things
          worse.
        </p>
      </section>

      {/* the three hard numbers */}
      <section className="shell mt-5 grid gap-3 sm:grid-cols-3">
        {AI_FACTS.map((f) => (
          <div key={f.n} className="rounded-[18px] border-[1.5px] border-[#17603c] bg-white p-4">
            <p className="text-[1.5rem] font-bold leading-none text-[#17603c]">{f.n}</p>
            <p className="mt-1.5 text-[0.8125rem] font-bold leading-snug text-ink">{f.label}</p>
            <p className="mt-1 text-[0.75rem] leading-snug text-slate">{f.detail}</p>
            <a
              href={f.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-[0.6875rem] font-bold uppercase tracking-wide text-[#1d5fa8]"
            >
              {f.source}
              <Icon name="external" className="h-3 w-3" strokeWidth={2.4} />
            </a>
          </div>
        ))}
      </section>

      {/* video */}
      <section className="shell mt-6">
        <div className="mb-3 border-b-[1.5px] border-line pb-3">
          <Chapter>Watch first</Chapter>
        </div>
        <div className="overflow-hidden rounded-[18px] border-[1.5px] border-line bg-white">
          <div className="aspect-video w-full">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${AI_VIDEO.id}?rel=0&modestbranding=1&playsinline=1`}
              title={`${AI_VIDEO.title} (${AI_VIDEO.channel})`}
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t-[1.5px] border-line p-3">
            <p className="text-[0.8125rem] font-bold">{AI_VIDEO.title}</p>
            <p className="text-[0.75rem] text-slate">{AI_VIDEO.channel} · {AI_VIDEO.length}</p>
          </div>
        </div>
      </section>

      {/* both sides */}
      <section className="shell mt-6">
        <div className="mb-4 border-b-[1.5px] border-line pb-3">
          <Chapter>Two sides</Chapter>
          <h2 className="mt-1 text-xl">What it costs, and what it gives back.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <Column heading="Where it costs the planet" tone={{ bg: '#fde7e2', edge: '#b8452f', ink: '#7a2b24' }} items={AI_COSTS} />
          <Column heading="Where it helps" tone={{ bg: '#eef9dc', edge: '#5f9c33', ink: '#1c4a2b' }} items={AI_GAINS} />
        </div>
      </section>

      {/* step by step */}
      <section className="shell mt-7">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b-[1.5px] border-line pb-3">
          <div>
            <Chapter>Your part</Chapter>
            <h2 className="mt-1 text-xl">Use AI without costing the Earth.</h2>
            <p className="mt-1 text-[0.8125rem] text-slate">Ten steps. Tap one to read it.</p>
          </div>
          <span className="text-[0.75rem] font-bold text-slate">
            {step + 1} of {total}
          </span>
        </div>

        <ol className="grid gap-2 md:grid-cols-2">
          {AI_STEPS.map((s, i) => {
            const open = step === i
            return (
              <li key={s.title}>
                <button
                  type="button"
                  onClick={() => setStep(open ? -1 : i)}
                  aria-expanded={open}
                  className={`flex w-full items-start gap-3 rounded-[14px] border-[1.5px] p-3 text-left transition-colors ${
                    open ? 'border-[#17603c] bg-[#eef9dc]' : 'border-line bg-panel hover:border-leaf-edge hover:bg-leaf-3'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[0.6875rem] font-bold ${
                      open ? 'bg-[#17603c] text-white' : 'bg-leaf text-green-deep'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.875rem] font-bold leading-snug text-ink">{s.title}</span>
                    {open && <span className="mt-1 block text-[0.8125rem] leading-snug text-ink-soft">{s.body}</span>}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>

        <div className="mt-3 flex items-center gap-2">
          <Btn variant="ghost" onClick={() => setStep((v) => (v <= 0 ? total - 1 : v - 1))} className="!px-3 !py-2 !text-[0.8125rem]">
            <Icon name="chevron" className="h-3.5 w-3.5 rotate-180" />
            Previous
          </Btn>
          <Btn onClick={() => setStep((v) => (v + 1 >= total ? 0 : v + 1))} className="!px-3.5 !py-2 !text-[0.8125rem]">
            Next step
            <Icon name="arrow" className="h-3.5 w-3.5" />
          </Btn>
        </div>
      </section>

      {/* links */}
      <section className="shell mt-7 pb-10">
        <div className="mb-3 border-b-[1.5px] border-line pb-3">
          <Chapter>Read more</Chapter>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {AI_LINKS.map((l) => (
            <a
              key={l.url}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col rounded-[14px] border-[1.5px] border-line bg-white p-3.5 transition-colors hover:border-leaf-edge hover:bg-leaf-3"
            >
              <span className="text-[0.875rem] font-bold text-green-deep">{l.name}</span>
              <span className="mt-1 text-[0.8125rem] leading-snug text-slate">{l.note}</span>
              <span className="mt-2 inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-wide text-slate">
                Open
                <Icon name="external" className="h-3 w-3" strokeWidth={2.4} />
              </span>
            </a>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Chip>Figures dated 2024 to 2026</Chip>
          <Chip>Sources linked, no estimates</Chip>
        </div>
      </section>
    </div>
  )
}
